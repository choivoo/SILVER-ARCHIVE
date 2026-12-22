import createMDX from "@next/mdx";

/** 정적 내보내기: 서버·유료 API 없이 Netlify 무료 티어에서 동작한다. */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  pageExtensions: ["ts", "tsx", "mdx"],
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default createMDX({})(nextConfig);
