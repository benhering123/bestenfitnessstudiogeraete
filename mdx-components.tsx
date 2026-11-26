import type { MDXComponents } from "mdx/types";
import SmartLink from "@/components/SmartLink";

// Every Markdown link and every <a> in MDX goes through SmartLink: internal links to pages that
// are not published render as plain text.
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return { a: SmartLink, ...components };
}
