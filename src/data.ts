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
  { name: "Boy Sniper" },
  { name: "Statix" },
];

export const battles = [
  { event: "Buck Ground Vol.100", where: "North Buck — Japan", note: "vs Sanraiz" },
  { event: "EBS France Qualifiers", where: "Studio Snipes — St Denis", note: "Top 16" },
  { event: "EBS 2026", where: "Preselections", note: "Babygirl Sniper — Top 8 Juniors" },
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

// 인스타 릴스 링크. 썸네일은 저작권 때문에 안 가져오고 타이포로만 표현.
export const clips = [
  {
    code: "Db3IMjasMv4",
    who: "YG Sniper",
    aka: "Jr Rudeboy",
    event: "France vs Netherlands",
    via: "instant.krump",
  },
  {
    code: "Db26eqrszXZ",
    who: "Samo",
    aka: "Twin Sniper",
    event: "France vs Netherlands",
    via: "instant.krump",
  },
  {
    code: "Dc_WfCjgUDD",
    who: "Jo",
    aka: "vs Sanraiz",
    event: "Buck Ground Vol.100",
    via: "jo.snpz",
  },
  {
    code: "DaGX8hbgn5_",
    who: "Soulja Sniper",
    event: "Dynasty Session — Lyon",
    via: "69buckcity",
  },
  {
    code: "DdgknTQIj1I",
    who: "Babygirl Sniper",
    aka: "Top 8 Juniors",
    event: "EBS 2026",
    via: "ebskrump",
  },
  {
    code: "DctydrwOGCd",
    who: "Space",
    aka: "Twin Street Ish",
    event: "EBS FR Qualifiers",
    via: "fcdkrump",
  },
];
export const reel = (code: string) => `https://www.instagram.com/reel/${code}/`;

// 유튜브 풀 배틀. 첫 번째가 메인 플레이어에 먼저 걸림.
export const films = [
  {
    id: "t7gE-w1DyAU",
    title: "Sniper & Slam vs Rucboi & Silent",
    event: "Juste Debout 2026 — Krump Final",
    channel: "Juste Debout Officiel",
  },
  {
    id: "yoDvdCbPSkA",
    title: "Griot vs Sniper",
    event: "EBS 2026 — Kingz Semi Final",
    channel: "EBS",
  },
  {
    id: "HqsrGvwlS-I",
    title: "Flipside vs YG Sniper",
    event: "EBS 2026 — Kingz Top 16",
    channel: "EBS",
  },
  {
    id: "8kd01WTpj3U",
    title: "Samo aka Twin Sniper vs Sniper",
    event: "Survival of the Fittest 2k26 — Men's Top 8",
    channel: "Brothersofkrump",
  },
  {
    id: "eZ79Hz4btOs",
    title: "Prince Sniper vs Soulja Zepek",
    event: "Dynasty Session Street Battles 8",
    channel: "Brothersofkrump",
  },
  {
    id: "jtcAVXdfHDo",
    title: "Sniper vs Jr Whiphead",
    event: "Sorvigolova Fest — Krump Boys 1/2",
    channel: "Whiphead Family",
  },
];

// 다가오는 일정. 날짜 지난 건 자동으로 안 보임. 비어 있으면 "곧 공개" 상태로 보임.
// 예) { date: "2027-01-24", title: "EBS France Qualifiers", city: "Paris", role: "Battle", link: "https://..." }
export type Gig = { date: string; title: string; city: string; role?: string; link?: string };
export const calendar: Gig[] = [];

// 섭외 문의. email 넣으면 메일 버튼도 같이 보임.
export const booking = {
  dm: "https://ig.me/m/sniperfam.worldwide",
  email: "",
  offers: ["Judging", "Judge demos", "Showcases", "Sessions & battles"],
};
