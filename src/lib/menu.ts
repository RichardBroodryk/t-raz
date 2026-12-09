import { sevensStops } from "@/data/sevens2026_27";

// The main menu. An item without href shows as "Soon" (not a link)
// until its guide is published.
export type MenuItem = { label: string; href?: string; note?: string; flags?: string[] };
export type MenuSection = { label: string; href?: string; logo?: string; items?: MenuItem[] };

export const menu: MenuSection[] = [
  {
    label: "International",
    logo: "/brand/traz-mark.webp",
    items: [
      { label: "World Cup 2027", href: "/world-cup-2027/", note: "Australia, 1 Oct – 13 Nov 2027", flags: ["au"] },
      { label: "Follow your team", href: "/world-cup-2027/teams/", note: "All 24 World Cup teams" },
      { label: "World Cup tickets", href: "/world-cup-2027/tickets/", note: "Official agents and packages" },
      { label: "Six Nations 2027", href: "/six-nations-2027/", note: "5 Feb – 13 Mar 2027" },
      { label: "Rugby Championship 2027", href: "/rugby-championship-2027/", note: "All Blacks v Springboks from 10 July" },
      { label: "2027 Tests & warm-ups", href: "/rugby-championship-2027/#tests", note: "Before the World Cup" },
    ],
  },
  {
    label: "Domestic",
    logo: "/brand/traz-domestic-logo.webp",
    items: [
      { label: "All club competitions", href: "/domestic/", note: "Overview" },
      { label: "United Rugby Championship", href: "/urc/", note: "16 clubs, 5 countries" },
      { label: "Investec Champions Cup", href: "/champions-cup/", note: "Final: Lyon, 22 May 2027" },
      { label: "EPCR Challenge Cup", href: "/challenge-cup/", note: "Final: Lyon, 21 May 2027" },
      { label: "Premiership", href: "/premiership/", note: "10 clubs · final at Twickenham", flags: ["gb-eng"] },
      { label: "Top 14", href: "/top-14/", note: "14 clubs · final at Stade de France", flags: ["fr"] },
      { label: "Super Rugby Pacific", href: "/super-rugby/", note: "10 teams · from 12 Feb 2027", flags: ["nz", "au", "fj"] },
      { label: "Japan League One", href: "/league-one/", note: "12 teams · from 12 Dec 2026", flags: ["jp"] },
    ],
  },
  {
    label: "Women",
    logo: "/brand/traz-her-logo.webp",
    items: [
      { label: "All women's rugby", href: "/women/", note: "Overview" },
      { label: "Women's Six Nations 2027", href: "/six-nations-2027/#women", note: "10 Apr – 15 May 2027" },
      { label: "Premiership Women's Rugby", href: "/women/#pwr", note: "Final at the Stoop, June 2027" },
      { label: "WXV Global Series", href: "/women/#wxv", note: "Home-and-away Tests 2026–28" },
      { label: "Women's World Cup 2029", href: "/women/#rwc2029", note: "Australia", flags: ["au"] },
    ],
  },
  {
    label: "Sevens",
    logo: "/brand/traz-7evens-logo.webp",
    items: [
      { label: "HSBC SVNS 2026/27", href: "/sevens/", note: "All nine cities" },
      ...sevensStops.map((s) => ({ label: `${s.flag} ${s.city}`, href: `/sevens/${s.slug}/`, note: s.dates })),
    ],
  },
  { label: "Venues", href: "/venues/" },
  { label: "About", href: "/about/" },
];
