import type { MDXComponents } from "mdx/types";
import Link from "next/link";
/** 내부 링크는 next/link로, 외부 링크는 새 창으로 연다. */
export function useMDXComponents(): MDXComponents {
  return { a: ({ href = "", children }) => (href.startsWith("/") ? <Link href={href}>{children}</Link> : <a href={href} target="_blank" rel="noreferrer noopener">{children}</a>) };
}
