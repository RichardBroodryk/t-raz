// Club colour badges: T-RAZ's own designs (a circle in the club's colours
// with a short code), NOT the clubs' logos, which are trademarks.
// Colours are approximate.

export type ClubStyle = { code: string; colors: [string, string] };

export const clubStyles: Record<string, ClubStyle> = {
  // URC
  Leinster: { code: "LEI", colors: ["#0047ab", "#002a6b"] },
  Munster: { code: "MUN", colors: ["#c8102e", "#7a0019"] },
  Ulster: { code: "ULS", colors: ["#d9d9d9", "#c8102e"] },
  Connacht: { code: "CON", colors: ["#00843d", "#111111"] },
  "Glasgow Warriors": { code: "GLA", colors: ["#0b1f3a", "#c8102e"] },
  Edinburgh: { code: "EDI", colors: ["#111111", "#c8102e"] },
  "Cardiff Rugby": { code: "CAR", colors: ["#69b3e7", "#111111"] },
  Dragons: { code: "DRA", colors: ["#c8102e", "#111111"] },
  Scarlets: { code: "SCA", colors: ["#c8102e", "#7a0019"] },
  Ospreys: { code: "OSP", colors: ["#111111", "#5a5a5a"] },
  Benetton: { code: "BEN", colors: ["#00843d", "#0b5a37"] },
  "Zebre Parma": { code: "ZEB", colors: ["#111111", "#8a8a8a"] },
  "Vodacom Bulls": { code: "BUL", colors: ["#0055a5", "#69b3e7"] },
  Lions: { code: "LIO", colors: ["#c8102e", "#e8e8e8"] },
  "Hollywoodbets Sharks": { code: "SHA", colors: ["#111111", "#7f8c8d"] },
  "DHL Stormers": { code: "STO", colors: ["#0055a5", "#0b1f3a"] },
  // PREM
  "Northampton Saints": { code: "NOR", colors: ["#00703c", "#c8a400"] },
  "Bath Rugby": { code: "BAT", colors: ["#002b5c", "#111111"] },
  "Leicester Tigers": { code: "LEI", colors: ["#00704a", "#c8102e"] },
  "Exeter Chiefs": { code: "EXE", colors: ["#111111", "#c8a400"] },
  Saracens: { code: "SAR", colors: ["#111111", "#c8102e"] },
  "Bristol Bears": { code: "BRI", colors: ["#002f6c", "#5ba3d9"] },
  "Sale Sharks": { code: "SAL", colors: ["#002b5c", "#4a90d9"] },
  "Gloucester Rugby": { code: "GLO", colors: ["#c8102e", "#e8e8e8"] },
  Harlequins: { code: "HAR", colors: ["#5ba3d9", "#c0186a"] },
  "Newcastle Red Bulls": { code: "NEW", colors: ["#d0021b", "#0b1f3a"] },
  // TOP 14
  "Union Bordeaux Bègles": { code: "UBB", colors: ["#7a1830", "#e8e8e8"] },
  "Stade Toulousain": { code: "TOU", colors: ["#c8102e", "#111111"] },
  "Montpellier Hérault Rugby": { code: "MHR", colors: ["#0b1f3a", "#5ba3d9"] },
  "Stade Français Paris": { code: "SFP", colors: ["#e5007e", "#0055a5"] },
  "Section Paloise": { code: "PAU", colors: ["#00703c", "#e8e8e8"] },
  "Racing 92": { code: "R92", colors: ["#5ba3d9", "#e8e8e8"] },
  "Stade Rochelais": { code: "SR", colors: ["#f2c400", "#111111"] },
  "ASM Clermont Auvergne": { code: "ASM", colors: ["#f2c400", "#003f87"] },
  "Aviron Bayonnais": { code: "BAY", colors: ["#5ba3d9", "#e8e8e8"] },
  "Castres Olympique": { code: "CO", colors: ["#0055a5", "#e8e8e8"] },
  "LOU Rugby": { code: "LOU", colors: ["#c8102e", "#111111"] },
  "USA Perpignan": { code: "USAP", colors: ["#c8102e", "#f2c400"] },
  "RC Toulon": { code: "RCT", colors: ["#c8102e", "#111111"] },
  "RC Vannes": { code: "RCV", colors: ["#111111", "#7a7a7a"] },
  // Super Rugby Pacific
  Blues: { code: "BLU", colors: ["#0055a5", "#0b1f3a"] },
  Chiefs: { code: "CHI", colors: ["#c8102e", "#f2c400"] },
  Crusaders: { code: "CRU", colors: ["#c8102e", "#111111"] },
  Highlanders: { code: "HIG", colors: ["#0b1f3a", "#f2c400"] },
  Hurricanes: { code: "HUR", colors: ["#f2c400", "#111111"] },
  Brumbies: { code: "BRU", colors: ["#002b5c", "#c8a400"] },
  Reds: { code: "RED", colors: ["#c8102e", "#7a0019"] },
  Waratahs: { code: "WAR", colors: ["#5ba3d9", "#002b5c"] },
  "Western Force": { code: "FOR", colors: ["#0055a5", "#f2c400"] },
  "Fijian Drua": { code: "DRU", colors: ["#003f87", "#69b3e7"] },
  // Challenge Cup guests
  "Black Lion": { code: "BL", colors: ["#111111", "#c8102e"] },
  "Toyota Cheetahs": { code: "CHE", colors: ["#f47920", "#0b1f3a"] },
  // Japan League One
  "Kobelco Kobe Steelers": { code: "KOB", colors: ["#c8102e", "#111111"] },
  "Saitama Wild Knights": { code: "WK", colors: ["#003f87", "#69b3e7"] },
  "Urayasu D-Rocks": { code: "DR", colors: ["#0055a5", "#5ba3d9"] },
  "Kubota Spears Funabashi Tokyo Bay": { code: "SPE", colors: ["#f47920", "#0b1f3a"] },
  "Tokyo Suntory Sungoliath": { code: "SUN", colors: ["#f2c400", "#111111"] },
  "Toshiba Brave Lupus Tokyo": { code: "BL", colors: ["#c8102e", "#e8e8e8"] },
  "Ricoh BlackRams Tokyo": { code: "BR", colors: ["#111111", "#c8102e"] },
  "Tochigi Honda Heat": { code: "HH", colors: ["#c8102e", "#111111"] },
  "Toyota Verblitz": { code: "VB", colors: ["#c8102e", "#e8e8e8"] },
  "Mitsubishi Sagamihara Dynaboars": { code: "DB", colors: ["#e2001a", "#111111"] },
  "Yokohama Canon Eagles": { code: "CE", colors: ["#c8102e", "#0b1f3a"] },
  "Shizuoka BlueRevs": { code: "BRV", colors: ["#0055a5", "#e8e8e8"] },
};

// Small flag for a club's country (England/Scotland/Wales use their own flags;
// Irish rugby is all-island, so Irish clubs show no flag).
const countryFlag: Record<string, string> = {
  Scotland: "gb-sct", Wales: "gb-wls", Italy: "it", "South Africa": "za", England: "gb-eng",
  France: "fr", "New Zealand": "nz", Australia: "au", Fiji: "fj", Georgia: "ge",
};
export const clubCountryFlag = (country: string) => countryFlag[country] ?? (/(Tokyo|Chiba|Hyogo|Saitama|Tochigi|Aichi|Kanagawa|Shizuoka)/.test(country) ? "jp" : undefined);
