// National team nicknames, flags and colours for T-RAZ's badges.
// These are NOT the unions' official emblems (those are trademarks):
// a badge is the country's flag (flag-icons, MIT) or, where a flag
// would be wrong for the team, a simple circle in the team's colours.

export type TeamStyle = {
  code: string; // 2–3 letters, used when there is no flag
  flag?: string; // flag-icons file name
  nickname?: string; // men's team
  womenNickname?: string; // women's team
  colors: [string, string];
};

export const teamStyles: Record<string, TeamStyle> = {
  "New Zealand": { code: "NZ", flag: "nz", nickname: "All Blacks", womenNickname: "Black Ferns", colors: ["#111111", "#4a4a4a"] },
  Australia: { code: "AUS", flag: "au", nickname: "Wallabies", womenNickname: "Wallaroos", colors: ["#f2b300", "#00843d"] },
  "South Africa": { code: "RSA", flag: "za", nickname: "Springboks", womenNickname: "Springbok Women", colors: ["#007a4d", "#ffb612"] },
  Argentina: { code: "ARG", flag: "ar", nickname: "Pumas", colors: ["#75aadb", "#ffffff"] },
  England: { code: "ENG", flag: "gb-eng", womenNickname: "Red Roses", colors: ["#ffffff", "#c8102e"] },
  France: { code: "FRA", flag: "fr", nickname: "Les Bleus", womenNickname: "Les Bleues", colors: ["#002395", "#ed2939"] },
  // The Ireland team represents the whole island, so it gets a green badge rather than a national flag.
  Ireland: { code: "IRE", colors: ["#169b62", "#0b5a37"] },
  Scotland: { code: "SCO", flag: "gb-sct", colors: ["#005eb8", "#0b1f3a"] },
  Wales: { code: "WAL", flag: "gb-wls", colors: ["#c8102e", "#00ab39"] },
  Italy: { code: "ITA", flag: "it", nickname: "Azzurri", womenNickname: "Azzurre", colors: ["#0066b3", "#003a70"] },
  Fiji: { code: "FIJ", flag: "fj", nickname: "Flying Fijians", womenNickname: "Fijiana", colors: ["#68bfe5", "#111111"] },
  Japan: { code: "JPN", flag: "jp", nickname: "Brave Blossoms", womenNickname: "Sakura XV", colors: ["#c8102e", "#ffffff"] },
  Georgia: { code: "GEO", flag: "ge", nickname: "Lelos", colors: ["#c8102e", "#7a0019"] },
  Romania: { code: "ROU", flag: "ro", nickname: "Oaks", colors: ["#002b7f", "#fcd116"] },
  Spain: { code: "ESP", flag: "es", nickname: "Leones", womenNickname: "Leonas", colors: ["#c60b1e", "#ffc400"] },
  Canada: { code: "CAN", flag: "ca", colors: ["#d80621", "#7a0019"] },
  Uruguay: { code: "URU", flag: "uy", nickname: "Teros", colors: ["#0038a8", "#75aadb"] },
  Portugal: { code: "POR", flag: "pt", nickname: "Lobos", colors: ["#006600", "#ff0000"] },
  USA: { code: "USA", flag: "us", nickname: "Eagles", womenNickname: "Women's Eagles", colors: ["#002868", "#bf0a30"] },
  Samoa: { code: "SAM", flag: "ws", nickname: "Manu Samoa", colors: ["#002b7f", "#ce1126"] },
  Tonga: { code: "TGA", flag: "to", nickname: "ʻIkale Tahi", colors: ["#c10000", "#ffffff"] },
  Zimbabwe: { code: "ZIM", flag: "zw", nickname: "Sables", colors: ["#006400", "#d40000"] },
  Chile: { code: "CHI", flag: "cl", nickname: "Cóndores", colors: ["#d52b1e", "#0039a6"] },
  "Hong Kong China": { code: "HKG", flag: "hk", colors: ["#de2910", "#ffffff"] },
};

export const styleFor = (name: string) => teamStyles[name];
export const nicknameFor = (name: string, women = false) =>
  women ? teamStyles[name]?.womenNickname : teamStyles[name]?.nickname;
