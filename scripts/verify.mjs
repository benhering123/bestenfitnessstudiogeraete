#!/usr/bin/env node
// One-command release check: `npm run verify`.
//
// Order: production build -> `next start` on a free port -> link crawl -> maker data ->
// JSON-LD -> copy overlap with the telju.de blog -> Lighthouse (mobile) on the money page.
// Each step prints one PASS or FAIL line. The server is always stopped, and the process exits
// non-zero when any step fails. A failed build stops the run, since nothing after it can be checked.

import { spawn } from "node:child_process";
import fs from "node:fs";
import net from "node:net";
import os from "node:os";
import path from "node:path";

const ROOT = process.cwd();
const MONEY_PAGE = "/fitnessstudio-geraete";
const LH_RUNS = 3;
const LH_MIN = 90;
const LH_CATEGORIES = ["performance", "accessibility", "seo"];

const results = [];
let server = null;

function record(name, ok, line) {
  results.push({ name, ok });
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}: ${line}`);
}

/** Runs a command; resolves with its exit code and combined output. `echo` streams it live. */
function run(cmd, args, { echo = false, env = {} } = {}) {
  return new Promise((resolve) => {
    const child = spawn(cmd, args, { cwd: ROOT, env: { ...process.env, ...env } });
    let out = "";
    const take = (chunk) => {
      out += chunk;
      if (echo) process.stdout.write(chunk);
    };
    child.stdout.on("data", take);
    child.stderr.on("data", take);
    child.on("error", (err) => resolve({ code: 127, out: String(err) }));
    child.on("close", (code) => resolve({ code: code ?? 1, out }));
  });
}

function freePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on("error", reject);
    srv.listen(0, "127.0.0.1", () => {
      const { port } = srv.address();
      srv.close(() => resolve(port));
    });
  });
}

async function startServer(port) {
  const bin = path.join(ROOT, "node_modules", ".bin", "next");
  // Own process group, so stopping it also stops any worker it spawned.
  server = spawn(bin, ["start", "-p", String(port), "-H", "127.0.0.1"], { cwd: ROOT, detached: true, stdio: "ignore" });
  const base = `http://127.0.0.1:${port}`;
  const deadline = Date.now() + 30_000;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(base + "/");
      if (res.status === 200) return base;
    } catch {
      // not listening yet
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`next start did not answer on ${base} within 30 s`);
}

function stopServer() {
  if (!server || server.exitCode !== null) return;
  try {
    process.kill(-server.pid, "SIGTERM");
  } catch {
    // already gone
  }
  server = null;
}

for (const sig of ["SIGINT", "SIGTERM"]) {
  process.on(sig, () => {
    stopServer();
    process.exit(130);
  });
}
process.on("exit", stopServer);

/** Runs one of the check scripts and records the PASS/FAIL line it prints. */
async function check(name, script, args) {
  const { code, out } = await run(process.execPath, [path.join(ROOT, "scripts", script), ...args]);
  const lines = out.trimEnd().split("\n");
  const verdict = lines.findLast((l) => /^(PASS|FAIL)\s/.test(l));
  for (const l of lines) if (l !== verdict) console.log(l);
  const line = verdict ? verdict.replace(/^(PASS|FAIL)\s+[\w-]+:\s*/, "") : `no verdict printed (exit ${code})`;
  record(name, code === 0, line);
}

function median(values) {
  const s = [...values].sort((a, b) => a - b);
  return s[Math.floor(s.length / 2)];
}

async function lighthouse(url) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "studio-lighthouse-"));
  const scores = Object.fromEntries(LH_CATEGORIES.map((c) => [c, []]));
  for (let i = 1; i <= LH_RUNS; i++) {
    const report = path.join(dir, `run-${i}.json`);
    // Lighthouse's default form factor is mobile with simulated throttling.
    const { code, out } = await run("npx", [
      "-y",
      "lighthouse@12",
      url,
      `--only-categories=${LH_CATEGORIES.join(",")}`,
      "--output=json",
      `--output-path=${report}`,
      "--chrome-flags=--headless=new --no-first-run --no-default-browser-check",
      "--quiet",
    ]);
    if (code !== 0 || !fs.existsSync(report)) {
      const tail = out.trim().split("\n").slice(-5).join(" | ");
      record("lighthouse", false, `run ${i} could not complete (exit ${code}): ${tail}`);
      return;
    }
    const lhr = JSON.parse(fs.readFileSync(report, "utf8"));
    if (lhr.runtimeError) {
      record("lighthouse", false, `run ${i}: ${lhr.runtimeError.code} ${lhr.runtimeError.message}`);
      return;
    }
    const row = LH_CATEGORIES.map((c) => {
      const s = Math.round((lhr.categories[c]?.score ?? 0) * 100);
      scores[c].push(s);
      return `${c} ${s}`;
    });
    console.log(`  lighthouse run ${i}/${LH_RUNS} (${lhr.configSettings.formFactor}): ${row.join(", ")}`);
  }
  const med = Object.fromEntries(LH_CATEGORIES.map((c) => [c, median(scores[c])]));
  const ok = LH_CATEGORIES.every((c) => med[c] >= LH_MIN);
  const summary = LH_CATEGORIES.map((c) => `${c} ${med[c]}`).join(", ");
  record("lighthouse", ok, `mobile ${MONEY_PAGE}, median of ${LH_RUNS}: ${summary} (minimum ${LH_MIN}); reports in ${dir}`);
}

async function main() {
  console.log("verify: production build ...");
  const build = await run("npm", ["run", "build"], { env: { NEXT_TELEMETRY_DISABLED: "1" } });
  if (build.code !== 0) {
    console.log(build.out.trim().split("\n").slice(-30).join("\n"));
    record("build", false, `next build exited ${build.code}; later checks skipped`);
    return;
  }
  const routes = (build.out.match(/^[┌├└]\s+[○●ƒ]/gm) || []).length;
  record("build", true, `next build succeeded (${routes} routes)`);

  const base = await startServer(await freePort());
  console.log(`verify: serving the build on ${base}`);
  try {
    await check("links", "crawl-links.mjs", [base]);
    await check("data", "check-data.mjs", []);
    await check("schema", "check-schema.mjs", [base]);
    await check("similarity", "similarity.mjs", [base]);
    await lighthouse(base + MONEY_PAGE);
  } finally {
    stopServer();
  }
}

main()
  .catch((err) => record("verify", false, err.message))
  .finally(() => {
    stopServer();
    const failed = results.filter((r) => !r.ok).map((r) => r.name);
    console.log(
      failed.length
        ? `\nverify: FAILED (${failed.join(", ")})`
        : `\nverify: all ${results.length} checks passed`,
    );
    process.exitCode = failed.length ? 1 : 0;
  });
