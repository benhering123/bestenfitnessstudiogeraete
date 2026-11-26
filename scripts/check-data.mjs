#!/usr/bin/env node
// Validates data/manufacturers/*.json against the rules written down in schema.json, without
// a JSON-Schema library:
//   - slug matches the file name, and only the keys the schema lists are present
//   - every required field exists and has a non-empty value and a "checked" ISO date not in the future
//   - every value has a source_url (https, string or non-empty list), except the exact value
//     "nicht angegeben": that string records that no maker page states the fact, so there is no
//     page to cite (schema.json, $defs.field "if/then")
// Exit code 0 when every file passes, 1 otherwise.

import fs from "node:fs";
import path from "node:path";

const DIR = path.join(process.cwd(), "data", "manufacturers");
const NOT_STATED = "nicht angegeben";

const schema = JSON.parse(fs.readFileSync(path.join(DIR, "schema.json"), "utf8"));
const required = schema.properties.fields.required;
const allowedFieldKeys = new Set(Object.keys(schema.$defs.field.properties));
const today = new Date().toISOString().slice(0, 10);

function hasValue(v) {
  if (Array.isArray(v)) return v.length > 0 && v.every((x) => typeof x === "string" && x.trim());
  if (typeof v === "string") return v.trim().length > 0;
  return typeof v === "number" || typeof v === "boolean";
}

function validSource(s) {
  const list = Array.isArray(s) ? s : [s];
  return list.length > 0 && list.every((u) => typeof u === "string" && /^https:\/\/\S+$/.test(u));
}

const problems = [];
let values = 0;
let sourced = 0;
let notStated = 0;
const files = fs.readdirSync(DIR).filter((f) => f.endsWith(".json") && f !== "schema.json").sort();

for (const file of files) {
  let doc;
  try {
    doc = JSON.parse(fs.readFileSync(path.join(DIR, file), "utf8"));
  } catch (err) {
    problems.push(`${file}: not valid JSON (${err.message})`);
    continue;
  }
  if (doc.slug !== file.replace(/\.json$/, "")) problems.push(`${file}: slug "${doc.slug}" does not match the file name`);
  const fields = doc.fields || {};
  for (const key of Object.keys(fields)) {
    if (!required.includes(key)) problems.push(`${file}: unknown field "${key}"`);
  }
  for (const key of required) {
    const f = fields[key];
    if (!f) {
      problems.push(`${file}: field "${key}" missing`);
      continue;
    }
    values++;
    for (const k of Object.keys(f)) if (!allowedFieldKeys.has(k)) problems.push(`${file}.${key}: unknown key "${k}"`);
    if (!hasValue(f.value)) problems.push(`${file}.${key}: empty value`);
    if (typeof f.checked !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(f.checked) || Number.isNaN(Date.parse(f.checked))) {
      problems.push(`${file}.${key}: "checked" is missing or not an ISO date`);
    } else if (f.checked > today) {
      problems.push(`${file}.${key}: "checked" ${f.checked} lies in the future`);
    }
    if (f.value === NOT_STATED) {
      notStated++;
      if (f.source_url !== undefined && !validSource(f.source_url)) problems.push(`${file}.${key}: source_url is not https`);
    } else if (!validSource(f.source_url)) {
      problems.push(`${file}.${key}: source_url missing or not https`);
    } else {
      sourced++;
    }
  }
}

for (const p of problems) console.log(`  - ${p}`);
console.log(
  `${problems.length ? "FAIL" : "PASS"}  data: ${files.length} maker files, ${values} values ` +
    `(${sourced} with source_url + checked, ${notStated} "${NOT_STATED}" with checked)`,
);
process.exit(problems.length ? 1 : 0);
