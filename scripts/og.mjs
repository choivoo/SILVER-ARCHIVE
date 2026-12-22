// 공유 이미지(public/og.png) 생성. 직접 그린 도형만 사용한다. 실행: node scripts/og.mjs
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
const html = `<body style="margin:0;width:1200px;height:630px;background:#0d111b;color:#f4f1e9;font-family:'Noto Serif CJK KR','Noto Serif KR',serif;position:relative;overflow:hidden">
<svg style="position:absolute;inset:0" viewBox="0 0 1200 630"><circle cx="930" cy="200" r="230" fill="#aab8cf" opacity=".12"/><circle cx="930" cy="200" r="86" fill="#d9dbe0"/><path fill="#1b2437" d="M0 630V450h80l34-50 34 50h70v-70l40-50 40 50v90h80V360l22-80 22 80v110h100v-60h110v80h90V330l30-90 30 90v130h110v-50h100l46-50 46 50v80h96v140Z"/><path fill="#121929" d="M0 630v-90h120v-40h90v60h160v-90l26-60 26 60v90h130v-50h110v60h140v-90h90v70h120v-40h188v120Z"/></svg>
<div style="position:absolute;left:84px;top:150px"><div style="font-size:92px;font-weight:700">실버 아카이브</div><div style="font-size:36px;color:#d6b878;margin-top:14px">실버 팰리스 공략 · 데이터베이스</div></div></body>`;
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.setContent(html);
await p.screenshot({ path: "public/og.png" });
await b.close();
