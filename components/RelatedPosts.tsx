// "Weiterlesen" block under a post. `paths` comes from the post's `related` export (copied from the
// link map). Only visible posts are listed, so drafts never appear here in a production build.
// While none of the related posts is out yet, the block points to the money page instead.
import Link from "next/link";
import { visiblePosts } from "@/lib/posts";

const HUB = { path: "/fitnessstudio-geraete", title: "Fitnessstudio-Geräte: Welche Geräte braucht ein Studio?" };

export default function RelatedPosts({ paths }: { paths: string[] }) {
  const posts = visiblePosts();
  const items = paths
    .map((p) => posts.find((post) => `/${post.slug}` === p))
    .filter((p) => p !== undefined)
    .map((p) => ({ path: `/${p.slug}`, title: p.title }));
  const list = items.length ? items : [HUB];
  return (
    <section className="related" aria-labelledby="weiterlesen">
      <h2 id="weiterlesen">Weiterlesen</h2>
      <ul>
        {list.map((item) => (
          <li key={item.path}>
            <Link href={item.path}>{item.title}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
