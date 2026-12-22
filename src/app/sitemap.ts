import type { MetadataRoute } from "next";
import { characters } from "@/data/characters";
import { guides } from "@/data/guides";
import { motives } from "@/data/motives";
import { teams } from "@/data/teams";
import { enemies } from "@/data/world";
import { CHECKED_AT } from "@/data/sources";
import { siteUrl } from "@/lib/site";
export const dynamic = "force-static";
const fixed = ["/", "/characters/", "/characters/compare/", "/motives/", "/motives/compare/", "/equipment/", "/tier-list/", "/banners/", "/teams/", "/teams/builder/", "/teams/recommend/", "/combat/", "/combat/rotations/", "/bosses/", "/guides/", "/tools/", "/tools/gacha/", "/tools/simulator/", "/tools/planner/", "/tools/reroll/", "/tools/damage/", "/tools/upgrade/", "/tools/build/", "/checklist/", "/map/", "/updates/", "/sources/"];
export default function sitemap(): MetadataRoute.Sitemap {
  const ids = (base: string, l: { id: string }[]) => l.map((x) => `${base}${x.id}/`);
  return [...fixed, ...ids("/characters/", characters), ...ids("/motives/", motives), ...ids("/teams/", teams), ...ids("/bosses/", enemies), ...guides.map((g) => `/guides/${g.slug}/`)].map((p) => ({ url: siteUrl + p, lastModified: CHECKED_AT }));
}
