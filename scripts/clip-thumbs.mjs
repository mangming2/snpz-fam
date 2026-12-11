// src/data.ts 의 clips 릴스 코드마다 썸네일을 public/clips/<code>.jpg 로 받아 둠.
// 이미 있는 건 건너뜀. 다시 받으려면 --force.
//   npm run thumbs
//   npm run thumbs -- --force
//
// 인스타 이미지 주소(og:image)는 서명이 만료돼서 사이트에 직접 걸면 며칠 뒤 깨짐 → 파일로 저장.

import { readFile, writeFile, mkdir, access } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const outDir = path.join(root, "public", "clips");
const force = process.argv.includes("--force");

const data = await readFile(path.join(root, "src", "data.ts"), "utf8");
const clipsBlock = data.slice(data.indexOf("export const clips"), data.indexOf("export const reel"));
const codes = [...clipsBlock.matchAll(/code:\s*"([^"]+)"/g)].map((m) => m[1]);

if (codes.length === 0) {
  console.error("src/data.ts 에서 clips 코드를 못 찾음");
  process.exit(1);
}

await mkdir(outDir, { recursive: true });

// 인스타는 일반 브라우저 UA엔 로그인 페이지를 주고, 링크 미리보기 봇 UA엔 og:image를 줌
const UA = "facebookexternalhit/1.1";
let failed = 0;

for (const code of codes) {
  const file = path.join(outDir, `${code}.jpg`);
  const exists = await access(file).then(() => true, () => false);
  if (exists && !force) {
    console.log(`skip  ${code} (이미 있음)`);
    continue;
  }
  try {
    const html = await (await fetch(`https://www.instagram.com/reel/${code}/`, { headers: { "User-Agent": UA } })).text();
    const m = html.match(/property="og:image"\s+content="([^"]+)"/) ?? html.match(/og:image" content="([^"]+)"/);
    if (!m) throw new Error("og:image 없음 (비공개/삭제된 릴스거나 인스타가 막음)");
    const url = m[1].replaceAll("&amp;", "&");
    const res = await fetch(url);
    if (!res.ok) throw new Error(`이미지 ${res.status}`);
    await writeFile(file, Buffer.from(await res.arrayBuffer()));
    console.log(`ok    ${code}`);
  } catch (e) {
    failed++;
    console.error(`fail  ${code}: ${e.message}`);
  }
}

if (failed) process.exit(1);
