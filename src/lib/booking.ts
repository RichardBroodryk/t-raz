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
  getYourGuidePartnerId: "", // GetYourGuide partner_id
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

export function flightsLink() {
  return "https://www.skyscanner.net/";
}

export function mapsLink(place: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;
}
