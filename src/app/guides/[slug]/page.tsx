import Link from "next/link";
import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import { EvidenceNote } from "@/components/evidence";
import { PageHeader } from "@/components/page";
import { guideBySlug, guideCategoryLabel, guides } from "@/data/guides";
import { BookmarkButton, ShareButton } from "@/features/user-buttons";
import { pageMeta, siteName, siteUrl } from "@/lib/site";
export const dynamicParams = false;
export const generateStaticParams = () => guides.map(({ slug }) => ({ slug }));
type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P) { const g = guideBySlug.get((await params).slug); return g ? pageMeta(g.title, g.summary, `/guides/${g.slug}/`) : {}; }
export default async function Page({ params }: P) {
  const g = guideBySlug.get((await params).slug);
  if (!g) notFound();
  const { default: Body } = (await import(`@content/guides/${g.slug}.mdx`)) as { default: ComponentType };
  const i = guides.indexOf(g);
  const next = guides[i + 1];
  const ld = { "@context": "https://schema.org", "@type": "Article", headline: g.title, description: g.summary, inLanguage: "ko", dateModified: g.evidence.checkedAt, mainEntityOfPage: `${siteUrl}/guides/${g.slug}/`, author: { "@type": "Organization", name: siteName } };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <PageHeader title={g.title} crumbs={[{ href: "/guides/", label: "공략" }]} lead={g.summary}><p className="mt-2 text-sm text-muted">{guideCategoryLabel[g.category]} · v{g.evidence.gameVersion} 기준 · {g.evidence.checkedAt} 확인</p><div className="mt-4 flex flex-wrap gap-2"><BookmarkButton href={`/guides/${g.slug}/`} /><ShareButton path={`/guides/${g.slug}/`} /></div></PageHeader>
      <article className="prose"><Body /></article>
      <div className="mt-10 max-w-[44rem] border-t border-line pt-4"><EvidenceNote evidence={g.evidence} />{next && <p className="mt-4">다음 공략: <Link className="link" href={`/guides/${next.slug}/`}>{next.title}</Link></p>}</div>
    </>
  );
}
