// =====================================================
// BOOKING / AFFILIATE LINKS
//
// Every outbound booking link is built here, so that once
// T-RAZ joins each partner programme, adding the partner ID
// below turns every link on the site into a paying link.
//
// Until an ID is filled in, links still work: they simply
// open the partner's normal search page for that city.
// =====================================================

export const affiliateIds = {
  bookingAid: "", // Booking.com Affiliate Partner Programme "aid"
  getYourGuidePartnerId: "4TZE0AU", // GetYourGuide partner_id (shared by T-CAZ and T-RAZ)
  skyscannerAssociateId: "", // Skyscanner (via Impact) — add when approved
};

function withParam(url: string, key: string, value: string) {
  if (!value) return url;
  const u = new URL(url);
  u.searchParams.set(key, value);
  return u.toString();
}

export function hotelsLink(place: string) {
  const url = `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(place)}`;
  return withParam(url, "aid", affiliateIds.bookingAid);
}

export function toursLink(place: string) {
  const url = `https://www.getyourguide.com/s/?q=${encodeURIComponent(place)}`;
  return withParam(url, "partner_id", affiliateIds.getYourGuidePartnerId);
}

// Approved Travelpayouts partner links (generated in the T-RAZ dashboard,
// marker 611836). Each short link carries the affiliate tracking.
// Awin partner links (publisher 3183487). clickref shows which page sold.
export const awinLinks = {
  championsSixNations:
    "https://www.awin1.com/cread.php?awinmid=53765&awinaffid=3183487&clickref=traz-sixnations&ued=https%3A%2F%2Fchampions-travel.com%2Frugby%2Fsix-nations-2027",
};

export const partnerLinks = {
  esimAiralo: "https://airalo.tpx.lu/dYmAmVqK",
  esimYesim: "https://yesim.tpx.lu/nasOmG5c",
  esimSaily: "https://saily.tpx.lu/87sNoMgE",
  toursKlook: "https://klook.tpx.lu/UconrX41",
  flightsKiwi: "https://kiwi.tpx.lu/xX2gVTpj",
  carHireQeeq: "https://qeeq.tpx.lu/4OHzNA0X",
  transfersWelcomePickups: "https://tpx.lu/9DhrSiyn",
  transfersKiwitaxi: "https://kiwitaxi.tpx.lu/foEv2sw8",
  cityPassGoCity: "https://gocity.tpx.lu/RMB4VC7F",
  toursKKday: "https://kkday.tpx.lu/qxMJkOBC",
  // City-specific attraction links (Tiqets), keyed by city slug
  attractionsTiqets: {
    sydney: "https://tiqets.tpx.lu/DxHXpyZR",
    melbourne: "https://tiqets.tpx.lu/3KCkRfxe",
    brisbane: "https://tiqets.tpx.lu/pZbylol2",
    perth: "https://tiqets.tpx.lu/1vvPMdez",
    adelaide: "https://tiqets.tpx.lu/xvcW5ILu",
    townsville: "https://tiqets.tpx.lu/1498tuqz",
  } as Record<string, string>,
  // City-specific tour links (Klook), keyed by World Cup city slug
  toursKlookCity: {
    perth: "https://klook.tpx.lu/to0ltkNw",
    townsville: "https://klook.tpx.lu/CId5bTIP",
    sydney: "https://klook.tpx.lu/0sc69rKJ",
    melbourne: "https://klook.tpx.lu/nX2W07Uk",
    brisbane: "https://klook.tpx.lu/g4mUMBkc",
    adelaide: "https://klook.tpx.lu/1RKb7NGh",
    newcastle: "https://klook.tpx.lu/AgxySTAj",
  } as Record<string, string>,
};

export function flightsLink() {
  return partnerLinks.flightsKiwi;
}

// Kiwi.com deep link: a flight search from Johannesburg to the airport named
// in an "airport" text such as "Sydney Airport (SYD), ...". Falls back to the
// plain Kiwi.com link when no IATA code is found.
const kiwiAffil = "affilid=travelpayoutsdeeplink_www.t-raz.co.za_ff3a9cfe222d4ce28e5efaa91-817130&sub1=ff3a9cfe222d4ce28e5efaa91-817130";
export function flightsTo(airport?: string) {
  const code = airport?.match(/\(([A-Z]{3})\)/)?.[1];
  if (!code) return partnerLinks.flightsKiwi;
  const from = code === "JNB" ? "CPT" : "JNB";
  return `https://www.kiwi.com/deep?${kiwiAffil}&lang=en&from=${from}&to=${code}`;
}

export function mapsLink(place: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;
}
