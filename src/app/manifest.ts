import type { MetadataRoute } from "next";
export const dynamic = "force-static";
export default function manifest(): MetadataRoute.Manifest { return { name: "실버 아카이브", short_name: "실버 아카이브", description: "실버 팰리스 비공식 공략 데이터베이스", lang: "ko", start_url: "/", display: "standalone", background_color: "#0d111b", theme_color: "#0d111b", icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }] }; }
