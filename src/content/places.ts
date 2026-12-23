/**
 * Where things happened: the Atlas's gazetteer.
 *
 * Coordinates are those of the named town, site or installation, in decimal
 * degrees to two places. Every entry was checked in December 2026 against the
 * coordinates recorded on the place's English Wikipedia article and agrees to
 * within a few kilometres, which is finer than a map of this scale can show. Only point locations are recorded. CHRONOS does not draw historical
 * borders: for most of the states in the Africa gallery no reliable boundary
 * exists to draw, and a line on a map would claim more than the sources do.
 *
 * Rules:
 *  - An event is marked at the first place named in its `location`. When the
 *    location names several places, `area` lists them so the marker does not
 *    claim the event for one town.
 *  - When an event belongs to a whole country or region, the marker sits at
 *    the capital (or the town named) and `area` says what it stands for.
 *  - An event with no single place (a world war, a pandemic) is not plotted;
 *    `unplacedEvents` records why, and the Atlas lists it beside the map.
 */
import type { CivilizationSites, EventPlace, Place } from "@/lib/types";

const at = (name: string, lat: number, lon: number): Place => ({ name, lat, lon });

const P = {
  lagos: at("Lagos, Nigeria", 6.45, 3.39),
  abuja: at("Abuja, Nigeria", 9.06, 7.49),
  portHarcourt: at("Port Harcourt, Nigeria", 4.82, 7.03),
  nairobi: at("Nairobi, Kenya", -1.29, 36.82),
  addis: at("Addis Ababa, Ethiopia", 9.03, 38.74),
  kigali: at("Kigali, Rwanda", -1.95, 30.11),
  pretoria: at("Pretoria, South Africa", -25.75, 28.19),
  newYork: at("New York City, United States", 40.71, -74.01),
  washington: at("Washington, D.C., United States", 38.91, -77.04),
  sanFrancisco: at("San Francisco, United States", 37.77, -122.42),
  losAngeles: at("Los Angeles, United States", 34.05, -118.24),
  london: at("London, United Kingdom", 51.51, -0.13),
  moscow: at("Moscow, Russia", 55.76, 37.62),
  baikonur: at("Baikonur Cosmodrome, Kazakhstan", 45.96, 63.31),
  cern: at("CERN, near Geneva, Switzerland", 46.23, 6.05),
} as const;

export const eventPlaces: Record<string, EventPlace> = {
  "wright-brothers-first-flight": at("Kill Devil Hills, North Carolina, United States", 36.02, -75.67),
  "amalgamation-of-nigeria": { ...P.lagos, area: "Lagos and Zungeru" },
  "russian-revolution": at("Petrograd (St Petersburg), Russia", 59.94, 30.31),
  "discovery-of-penicillin": P.london,
  "wall-street-crash-1929": P.newYork,
  "aba-womens-war": { ...at("Aba, Nigeria", 5.11, 7.37), area: "Oloko, Aba and Opobo, south-eastern Nigeria" },
  "founding-of-the-united-nations": P.sanFrancisco,
  "independence-of-india": { ...at("New Delhi, India", 28.61, 77.21), area: "New Delhi, India, and Karachi, Pakistan" },
  "apartheid-begins": { ...P.pretoria, area: "South Africa" },
  "mau-mau-uprising-kenya-independence": { ...P.nairobi, area: "Central Kenya and Nairobi" },
  "discovery-of-dna-structure": { ...at("Cambridge, United Kingdom", 52.21, 0.12), area: "Cambridge and London" },
  "ghana-independence": at("Accra, Ghana", 5.56, -0.2),
  "sputnik-launch": P.baikonur,
  "sharpeville-massacre": at("Sharpeville, South Africa", -26.69, 27.87),
  "congo-independence-and-crisis": at("Léopoldville (now Kinshasa), DR Congo", -4.32, 15.31),
  "nigerian-independence": P.lagos,
  "first-human-in-space": P.baikonur,
  "algerian-independence": at("Algiers, Algeria", 36.75, 3.06),
  "cuban-missile-crisis": { ...at("Havana, Cuba", 23.11, -82.37), area: "Cuba, Washington and Moscow" },
  "founding-of-the-oau": P.addis,
  "march-on-washington": P.washington,
  "nigerian-first-republic": P.lagos,
  "nigeria-1966-coups": { ...P.lagos, area: "Lagos, Kaduna and Ibadan" },
  "nigerian-civil-war": { ...at("Enugu, Nigeria", 6.44, 7.5), area: "South-eastern Nigeria, the secessionist Republic of Biafra" },
  "first-heart-transplant": at("Groote Schuur Hospital, Cape Town, South Africa", -33.94, 18.46),
  "arpanet-first-message": { ...P.losAngeles, area: "Los Angeles and Menlo Park, California" },
  "nigerian-oil-boom": { ...P.lagos, area: "Lagos and the Niger Delta" },
  "oil-crisis-1973": { ...at("Kuwait City, Kuwait", 29.37, 47.98), area: "Kuwait City; the crisis was felt worldwide" },
  "mozambique-angola-independence": { ...at("Lisbon, Portugal", 38.72, -9.14), area: "Lisbon, Maputo and Luanda" },
  "soweto-uprising": at("Soweto, Johannesburg, South Africa", -26.25, 27.85),
  "green-belt-movement-founded": P.nairobi,
  "festac-77": { ...P.lagos, area: "Lagos and Kaduna" },
  "iranian-revolution": at("Tehran, Iran", 35.69, 51.39),
  "nigeria-second-republic": P.lagos,
  "zimbabwe-independence": at("Salisbury (now Harare), Zimbabwe", -17.83, 31.05),
  "eradication-of-smallpox": at("Geneva, Switzerland", 46.2, 6.14),
  "identification-of-hiv-aids": P.losAngeles,
  "ibm-pc-launch": P.newYork,
  "live-aid-and-the-ethiopian-famine": { ...P.london, area: "London and Philadelphia" },
  "wole-soyinka-nobel-prize": at("Stockholm, Sweden", 59.33, 18.07),
  "chernobyl-disaster": at("Chernobyl Nuclear Power Plant, Ukraine", 51.39, 30.1),
  "invention-of-the-world-wide-web": P.cern,
  "fall-of-the-berlin-wall": at("Berlin, Germany", 52.52, 13.4),
  "release-of-nelson-mandela": { ...at("Victor Verster Prison, near Paarl, South Africa", -33.84, 19.02), area: "Victor Verster Prison and Cape Town" },
  "hubble-space-telescope-launch": at("Kennedy Space Center, Florida, United States", 28.52, -80.65),
  "abuja-becomes-capital": P.abuja,
  "dissolution-of-the-soviet-union": P.moscow,
  "living-in-bondage-nollywood": P.lagos,
  "june-12-1993-election": { ...P.abuja, area: "Nigeria, nationwide" },
  "rwandan-genocide": { ...P.kigali, area: "Rwanda" },
  "south-africa-first-democratic-election": { ...P.pretoria, area: "South Africa, nationwide" },
  "execution-of-ken-saro-wiwa": P.portHarcourt,
  "dolly-the-sheep": at("Roslin Institute, near Edinburgh, United Kingdom", 55.86, -3.2),
  "asian-financial-crisis": { ...at("Bangkok, Thailand", 13.76, 100.5), area: "Thailand, then East and South-East Asia" },
  "introduction-of-the-euro": { ...at("Frankfurt, Germany", 50.11, 8.68), area: "Eleven European Union states" },
  "nigeria-return-to-democracy": P.abuja,
  "gsm-launch-in-nigeria": { ...P.lagos, area: "Lagos, Abuja and Port Harcourt" },
  "september-11-attacks": { ...P.newYork, area: "New York City, Arlington (Virginia) and Shanksville (Pennsylvania)" },
  "founding-of-the-african-union": at("Durban, South Africa", -29.86, 31.02),
  "human-genome-project-completed": { ...at("Bethesda, Maryland, United States", 38.98, -77.11), area: "Bethesda and partner laboratories worldwide" },
  "indian-ocean-tsunami-2004": { ...at("Off the west coast of Sumatra, Indonesia", 3.32, 95.85), area: "The earthquake’s epicentre; the waves struck coasts around the Indian Ocean" },
  "launch-of-the-iphone": P.sanFrancisco,
  "launch-of-m-pesa": P.nairobi,
  "global-financial-crisis-2008": { ...P.newYork, area: "New York City and financial centres worldwide" },
  "election-of-barack-obama": { ...P.washington, area: "United States" },
  "south-africa-world-cup-2010": { ...at("Johannesburg, South Africa", -26.2, 28.05), area: "Johannesburg and eight other host cities" },
  "arab-spring": { ...at("Sidi Bouzid, Tunisia", 35.04, 9.48), area: "Where it began; it spread across North Africa and the Middle East" },
  "south-sudan-independence": at("Juba, South Sudan", 4.85, 31.58),
  "afrobeats-goes-global": { ...P.lagos, area: "Lagos, Accra and London" },
  "discovery-of-the-higgs-boson": P.cern,
  "west-africa-ebola-epidemic": { ...at("Conakry, Guinea", 9.51, -13.71), area: "Guinea, Liberia and Sierra Leone" },
  "african-tech-startups-rise": { ...P.lagos, area: "Lagos, Nairobi and across Africa" },
  "nigeria-rebased-gdp-2014": P.abuja,
  "chibok-schoolgirls-kidnapping": at("Chibok, Borno State, Nigeria", 10.87, 12.85),
  "nigeria-2015-election": { ...P.abuja, area: "Nigeria, nationwide" },
  "detection-of-gravitational-waves": { ...at("LIGO Hanford, Washington, United States", 46.46, -119.41), area: "Hanford, Washington, and Livingston, Louisiana" },
  "paris-agreement": at("Le Bourget, near Paris, France", 48.94, 2.43),
  "alphago-defeats-lee-sedol": at("Seoul, South Korea", 37.57, 126.98),
  "afcfta-agreement": P.kigali,
  "covid-19-pandemic": { ...at("Wuhan, China", 30.59, 114.31), area: "Where the virus was first identified; the pandemic was worldwide" },
  "end-sars-protests": { ...P.lagos, area: "Lagos, Abuja and other cities" },
  "james-webb-space-telescope-launch": at("Guiana Space Centre, Kourou, French Guiana", 5.17, -52.69),
  "russian-invasion-of-ukraine": { ...at("Kyiv, Ukraine", 50.45, 30.52), area: "Ukraine" },
  "launch-of-chatgpt": P.sanFrancisco,
};

/** Events that no single point can stand for, with the reason shown to readers. */
export const unplacedEvents: Record<string, string> = {
  "first-world-war": "Fought across Europe, the Middle East, Africa, Asia and the oceans",
  "influenza-pandemic-1918": "Worldwide",
  "second-world-war": "Fought across Europe, Asia, Africa, the Pacific and the Atlantic",
  "year-of-africa-1960": "Seventeen countries across the continent",
  "apollo-11-moon-landing": "The Sea of Tranquillity, on the Moon",
};

/**
 * Sites of the states in the Africa gallery: capitals and principal towns named
 * in each entry. `from` and `to` give the span shown on the Atlas's time band
 * and follow the entry's own dating; negative years are BCE.
 */
export const civilizationSites: Record<string, CivilizationSites> = {
  "ancient-egypt": {
    from: -3100,
    to: -30,
    sites: [
      { ...at("Memphis", 29.85, 31.25), note: "Capital" },
      { ...at("Thebes", 25.72, 32.61), note: "Capital" },
      { ...at("Alexandria", 31.2, 29.92), note: "Capital under the Ptolemies" },
    ],
  },
  "kush-and-nubia": {
    from: -2500,
    to: 350,
    sites: [
      { ...at("Kerma", 19.6, 30.41), note: "First capital" },
      { ...at("Napata", 18.54, 31.83), note: "Capital" },
      { ...at("Meroë", 16.94, 33.75), note: "Capital; the pyramid fields" },
    ],
  },
  aksum: {
    from: 1,
    to: 950,
    sites: [
      { ...at("Aksum", 14.13, 38.72), note: "Capital" },
      { ...at("Adulis", 15.26, 39.66), note: "Principal port, on the Red Sea" },
    ],
  },
  "ghana-wagadu": {
    from: 800,
    to: 1240,
    sites: [{ ...at("Koumbi Saleh", 15.77, -7.97), note: "Probable capital" }],
  },
  "swahili-coast": {
    from: 800,
    to: 1890,
    sites: [
      { ...at("Lamu", -2.27, 40.9) },
      { ...at("Malindi", -3.22, 40.12) },
      { ...at("Mombasa", -4.04, 39.67) },
      { ...at("Zanzibar", -6.16, 39.19) },
      { ...at("Kilwa", -8.96, 39.51) },
      { ...at("Sofala", -20.15, 34.72) },
    ],
  },
  "ife-and-yoruba-city-states": {
    from: 1100,
    to: 1500,
    sites: [{ ...at("Ile-Ife", 7.48, 4.56), note: "Sacred and artistic centre" }],
  },
  "great-zimbabwe": {
    from: 1100,
    to: 1450,
    sites: [{ ...at("Great Zimbabwe", -20.27, 30.93), note: "The stone-walled capital" }],
  },
  "benin-kingdom": {
    from: 1200,
    to: 1897,
    sites: [{ ...at("Benin City", 6.34, 5.62), note: "Capital" }],
  },
  "mali-empire": {
    from: 1235,
    to: 1600,
    sites: [
      { ...at("Timbuktu", 16.77, -3.01), note: "City of mosques and schools" },
      { ...at("Djenné", 13.91, -4.55), note: "Trading city" },
    ],
  },
  "ethiopian-empire": {
    from: 1270,
    to: 1974,
    sites: [
      { ...at("Gondar", 12.6, 37.47), note: "Capital from 1636" },
      { ...at("Addis Ababa", 9.03, 38.74), note: "Capital from the 1880s" },
      { ...at("Adwa", 14.17, 38.9), note: "Victory over Italy, 1896" },
    ],
  },
  "oyo-empire": {
    from: 1400,
    to: 1836,
    sites: [{ ...at("Oyo-Ile (Old Oyo)", 8.98, 4.31), note: "Capital; position approximate" }],
  },
  "songhai-empire": {
    from: 1464,
    to: 1591,
    sites: [
      { ...at("Gao", 16.27, -0.04), note: "Capital, on the Niger" },
      { ...at("Timbuktu", 16.77, -3.01), note: "Centre of scholarship" },
    ],
  },
  "transatlantic-slave-trade": { from: 1501, to: 1866, sites: [] },
  "sokoto-caliphate": {
    from: 1804,
    to: 1903,
    sites: [
      { ...at("Sokoto", 13.06, 5.24), note: "Capital, founded 1809" },
      { ...at("Gwandu", 12.5, 4.64), note: "Second centre" },
      { ...at("Kano", 12.0, 8.52), note: "Textile city" },
    ],
  },
};
