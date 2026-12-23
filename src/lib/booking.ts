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

/** LateRooms (Awin) hotel search around a point, for UK venues. */
export function lateroomsLink(region: string, lat: number, lng: number, clickref = "traz-hotels") {
  const rooms = JSON.stringify([{ adults: 2, children: [], kidsAge: [] }]);
  const dest =
    "https://www.laterooms.com/searches/?region=" + encodeURIComponent(region) +
    `&lat=${lat}&lng=${lng}&rooms=` + encodeURIComponent(rooms);
  return `https://www.awin1.com/cread.php?awinmid=74386&awinaffid=3183487&clickref=${clickref}&ued=${encodeURIComponent(dest)}`;
}

/** UK grounds: LateRooms search centred on the stadium. */
export const lateroomsVenues: Record<string, [string, number, number]> = {
  murrayfield: ["Edinburgh, Edinburgh, United Kingdom", 55.9422, -3.2409],
  twickenham: ["Twickenham, London, United Kingdom", 51.456, -0.3415],
  "principality-stadium": ["Cardiff, Cardiff, United Kingdom", 51.4782, -3.1826],
  "stadium-of-light": ["Sunderland, Tyne and Wear, United Kingdom", 54.9146, -1.3884],
  "franklins-gardens": ["Northampton, Northamptonshire, United Kingdom", 52.2404, -0.9182],
  "affidea-stadium": ["Belfast, Belfast, United Kingdom", 54.5795, -5.9196],
  scotstoun: ["Glasgow, Glasgow, United Kingdom", 55.881, -4.34],
  "cardiff-arms-park": ["Cardiff, Cardiff, United Kingdom", 51.4797, -3.184],
  "rodney-parade": ["Newport, Newport, United Kingdom", 51.588, -2.9881],
  "parc-y-scarlets": ["Llanelli, Carmarthenshire, United Kingdom", 51.6787, -4.1314],
  "st-helens": ["Swansea, Swansea, United Kingdom", 51.6118, -3.964],
  "recreation-ground": ["Bath, Somerset, United Kingdom", 51.3826, -2.356],
  "ashton-gate": ["Bristol, Bristol, United Kingdom", 51.44, -2.6203],
  "sandy-park": ["Exeter, Devon, United Kingdom", 50.7095, -3.4677],
  kingsholm: ["Gloucester, Gloucestershire, United Kingdom", 51.8717, -2.2425],
  "twickenham-stoop": ["Twickenham, London, United Kingdom", 51.4508, -0.3434],
  "welford-road": ["Leicester, Leicestershire, United Kingdom", 52.6243, -1.1326],
  "kingston-park": ["Newcastle upon Tyne, Tyne and Wear, United Kingdom", 55.0189, -1.6727],
  "corpacq-stadium": ["Salford, Greater Manchester, United Kingdom", 53.4703, -2.377],
  "stonex-stadium": ["Barnet, London, United Kingdom", 51.6034, -0.2375],
};

export function venueHotels(slug: string): string | undefined {
  const r = lateroomsVenues[slug];
  return r ? lateroomsLink(r[0], r[1], r[2]) : undefined;
}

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
