import { existsSync } from "node:fs";
import { guides } from "../src/data/guides";
import { validateData } from "../src/data/validate";
const problems = [...validateData(), ...guides.filter((g) => !existsSync(`content/guides/${g.slug}.mdx`)).map((g) => `guides: ${g.slug}.mdx 없음`)];
if (problems.length) { console.error(problems.join("\n")); console.error(`문제 ${problems.length}건`); process.exit(1); }
console.log("데이터 검증 통과");
