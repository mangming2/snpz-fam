// 사이트에 들어가는 모든 내용은 여기서 관리.
// 인스타(@sniperfam.worldwide) 게시물 캡션 기준으로 정리했음 — 틀린 부분은 여기만 고치면 됨.

export const IG = "https://www.instagram.com/sniperfam.worldwide/";
export const ig = (handle: string) => `https://www.instagram.com/${handle}/`;

export const branches = [
  {
    tag: "SNPZ",
    name: "Sniperz",
    line: "The original scope. Lock on, take the shot, no wasted rounds.",
  },
  {
    tag: "ISHZ",
    name: "Street Ish",
    line: "Raw from the pavement. The get-off before the music even drops.",
  },
  {
    tag: "CHRZ",
    name: "Chroma",
    line: "Every character, a different colour. Same fam underneath.",
  },
] as const;

export type Member = {
  name: string;
  aka?: string;
  handle?: string;
  from?: string;
};

export const roster: Member[] = [
  { name: "YG Sniper", aka: "Jr Rudeboi" },
  { name: "Samo", aka: "Twin Sniper" },
  { name: "Space", aka: "Twin Street Ish", handle: "space.4000" },
  { name: "Prince Sniper", from: "🇷🇪" },
  { name: "Soulja Sniper" },
  { name: "Young Sniper" },
  { name: "J.Dot Sniper", aka: "Twin Quake", handle: "one_dnice" },
  { name: "Baby Girl Sniper", handle: "manola_aku" },
  { name: "Lil Sniper", handle: "346.snpz" },
  { name: "Jo", aka: "SNPZ", handle: "jo.snpz" },
  { name: "Overlord", aka: "SNPZ", handle: "overlord_snpz" },
  { name: "Statix" },
];

export const battles = [
  { event: "Buck Ground Vol.100", where: "North Buck — Japan", note: "vs Sanraiz" },
  { event: "EBS France Qualifiers", where: "Studio Snipes — St Denis", note: "Top 16" },
  { event: "France vs Netherlands", where: "FR / NL", note: "Opening session" },
  { event: "Freedom City 9", where: "—", note: "Judge demo" },
  { event: "Dynasty Session", where: "Lyon", note: "Rounds" },
  { event: "Around The Buck", where: "Spain", note: "Rounds" },
  { event: "Buck2Street 3", where: "—", note: "Shin vs Statix" },
  { event: "No Cap Battle", where: "—", note: "Prince Sniper" },
  { event: "Parkli Klash 2k26", where: "—", note: "Judge demo" },
  { event: "Sorvigolova Camp", where: "Moscow", note: "Battle" },
  { event: "Krump of Taiwan session", where: "Taipei", note: "Session" },
  { event: "Ten Years of Marshon", where: "Showcase", note: "J.Dot Sniper" },
];

export const cities = [
  "Paris",
  "St Denis",
  "Lyon",
  "La Réunion",
  "Côte d'Ivoire",
  "Taipei",
  "Moscow",
  "Japan",
  "Spain",
  "Netherlands",
];

// 사진 넣고 싶으면 public/photos/ 에 파일 넣고 여기에 추가.
// 비어 있으면 갤러리 섹션은 안 보임.
export const photos: { src: string; caption: string }[] = [];

export const drop = {
  handle: "sniperzclothing1",
  title: "DROP 001",
  line: "What started as a vision is finally here.",
};
