import type { Localized } from "./types";

const d = <T extends Record<string, Localized>>(x: T) => x;

export const DICT = d({
  brandTagline: { en: "Independent Citizen-Led Portal", fil: "Malayang Portal ng Mamamayan" },
  badge: { en: "Independent Citizen-Led Portal · Valenzuela City", fil: "Malayang Portal ng Mamamayan · Lungsod ng Valenzuela" },
  heroSubtitle: {
    en: "Find any city service, barangay, or hotline in seconds.",
    fil: "Hanapin ang anumang serbisyo, barangay, o hotline sa ilang segundo.",
  },
  searchPlaceholder: {
    en: "Search services, barangays, permits, or hotlines…",
    fil: "Maghanap ng serbisyo, barangay, permit, o hotline…",
  },
  searchShort: { en: "Search permits, barangays, hotlines…", fil: "Maghanap ng permit, barangay, hotline…" },
  searchButton: { en: "Search", fil: "Hanapin" },
  searchLabel: { en: "Search One Valenzuela", fil: "Maghanap sa One Valenzuela" },
  searchEmpty: { en: "No matches. Try “permit”, “Malinta”, or “fire”.", fil: "Walang tugma. Subukan ang “permit”, “Malinta”, o “bumbero”." },
  searchHint: { en: "Popular searches", fil: "Madalas hanapin" },
  typeService: { en: "Service", fil: "Serbisyo" },
  typeBarangay: { en: "Barangay", fil: "Barangay" },
  typeHotline: { en: "Hotline", fil: "Hotline" },
  typeLandmark: { en: "Landmark", fil: "Palatandaan" },
  typePage: { en: "Page", fil: "Pahina" },

  navServices: { en: "Services", fil: "Serbisyo" },
  navBarangays: { en: "33 Barangays", fil: "33 Barangay" },
  navWorkspace: { en: "Workspace", fil: "Workspace" },
  navDiscover: { en: "Discover", fil: "Tuklasin" },
  navOpenData: { en: "Open Data", fil: "Open Data" },
  navOverview: { en: "Overview", fil: "Pangkalahatan" },
  navCityServices: { en: "City Services", fil: "Serbisyo ng Lungsod" },
  navEmergency: { en: "Emergency & Safety", fil: "Emergency at Kaligtasan" },
  navAbout: { en: "About & Credits", fil: "Tungkol at Kredito" },
  navHome: { en: "Home", fil: "Home" },
  menu: { en: "Menu", fil: "Menu" },
  openMenu: { en: "Open menu", fil: "Buksan ang menu" },
  closeMenu: { en: "Close menu", fil: "Isara ang menu" },
  language: { en: "Language", fil: "Wika" },

  alertPill: { en: "ALERT", fil: "ALERT" },
  alertModalTitle: { en: "Emergency? Call the ALERT Center", fil: "Emergency? Tumawag sa ALERT Center" },
  alertModalBody: {
    en: "Valenzuela's ALERT Center / CDRRMO responds to emergencies 24/7. Tap a number to call.",
    fil: "Ang ALERT Center / CDRRMO ng Valenzuela ay tumutugon sa emergency 24/7. Pindutin ang numero para tumawag.",
  },
  allHotlines: { en: "All emergency hotlines", fil: "Lahat ng emergency hotline" },
  call: { en: "Call", fil: "Tawagan" },
  close: { en: "Close", fil: "Isara" },
  alert247: { en: "24/7 ALERT", fil: "24/7 ALERT" },

  quickTasks: { en: "Quick Citizen Tasks", fil: "Mabilisang Gawain" },
  quickTasksSub: { en: "Step-by-step guides", fil: "Sunud-sunod na gabay" },
  audienceTabs: { en: "Choose who you are", fil: "Piliin kung sino ka" },
  allGuides: { en: "All service guides", fil: "Lahat ng gabay" },

  barangayFinder: { en: "Barangay Finder", fil: "Hanapin ang Barangay" },
  barangayFinderSub: { en: "Find services for your barangay", fil: "Hanapin ang serbisyo para sa iyong barangay" },
  selectBarangay: { en: "Select your barangay…", fil: "Piliin ang iyong barangay…" },
  filterBarangays: { en: "Type to filter barangays", fil: "Mag-type para salain ang barangay" },
  district: { en: "District", fil: "Distrito" },
  district1: { en: "District 1", fil: "Distrito 1" },
  district2: { en: "District 2", fil: "Distrito 2" },
  noBarangay: { en: "No barangay matches that name.", fil: "Walang barangay na tugma." },

  inNumbers: { en: "Valenzuela in Numbers", fil: "Valenzuela sa Bilang" },
  population: { en: "Population", fil: "Populasyon" },
  psaCensus: { en: "2024 PSA Census", fil: "2024 PSA Census" },
  barangays: { en: "Barangays", fil: "Barangay" },
  twoDistricts: { en: "2 districts", fil: "2 distrito" },
  residents2024: { en: "Residents · 2024 PSA", fil: "Residente · 2024 PSA" },
  barangaysDistricts: { en: "Barangays · Districts 1 & 2", fil: "Barangay · Distrito 1 at 2" },
  discoverValenzuela: { en: "Discover Valenzuela", fil: "Tuklasin ang Valenzuela" },

  emergencyHub: { en: "Emergency & Safety Hub", fil: "Emergency at Kaligtasan" },
  emergencyHubSub: { en: "Hotlines listed on valenzuela.gov.ph", fil: "Mga hotline mula sa valenzuela.gov.ph" },
  hotlinesChip: { en: "Hotlines", fil: "Hotline" },
  floodWatch: { en: "Tullahan & Flood Watch", fil: "Tullahan at Bantay-Baha" },
  floodWatchChip: { en: "Flood Watch", fil: "Bantay-Baha" },

  openWorkspace: { en: "Open the Digital City Workspace", fil: "Buksan ang Digital City Workspace" },
  openWorkspaceSub: {
    en: "Services, barangays, hotlines and landmarks in one calm dashboard.",
    fil: "Serbisyo, barangay, hotline at palatandaan sa iisang dashboard.",
  },
  openWorkspaceCta: { en: "Open Workspace", fil: "Buksan ang Workspace" },

  welcome: { en: "Magandang araw,", fil: "Magandang araw," },
  welcomeName: { en: "Valenzuelano.", fil: "Valenzuelano." },
  welcomeSub: {
    en: "City services, 33 barangays, and verified hotlines—built for everyday life in Valenzuela.",
    fil: "Serbisyo ng lungsod, 33 barangay, at beripikadong hotline—para sa araw-araw na buhay sa Valenzuela.",
  },
  featuredServices: { en: "Featured Citizen Services", fil: "Tampok na Serbisyo" },
  allServices: { en: "All services", fil: "Lahat ng serbisyo" },
  guide: { en: "Guide", fil: "Gabay" },
  barangaysExplorer: { en: "33 Barangays Explorer", fil: "Explorer ng 33 Barangay" },
  showingOf: { en: "Showing {shown} of {total} in {district}", fil: "Ipinapakita ang {shown} sa {total} sa {district}" },
  browseAll: { en: "Browse all 33 barangays", fil: "Tingnan ang lahat ng 33 barangay" },
  discoverKicker: { en: "Discover Valenzuela", fil: "Tuklasin ang Valenzuela" },
  discoverCardTitle: { en: "People's Park · Polo Church · Museo Valenzuela", fil: "People's Park · Simbahan ng Polo · Museo Valenzuela" },

  servicesTitle: { en: "City Services", fil: "Serbisyo ng Lungsod" },
  servicesSub: {
    en: "Step-by-step civic guides with checklists and official links. Always confirm requirements with the office concerned.",
    fil: "Sunud-sunod na gabay na may checklist at opisyal na link. Laging kumpirmahin ang requirement sa kinauukulang tanggapan.",
  },
  filterAll: { en: "All", fil: "Lahat" },
  filterServices: { en: "Filter guides…", fil: "Salain ang gabay…" },
  steps: { en: "Steps", fil: "Mga Hakbang" },
  officialLinks: { en: "Official links", fil: "Opisyal na link" },
  contact: { en: "Contact", fil: "Kontak" },
  noGuides: { en: "No guides match your search.", fil: "Walang gabay na tugma." },
  guidesCount: { en: "{n} guides", fil: "{n} gabay" },

  barangaysTitle: { en: "33 Barangays Directory", fil: "Direktoryo ng 33 Barangay" },
  barangaysSub: {
    en: "Every barangay of Valenzuela City by legislative district, as listed on valenzuela.gov.ph and coded by the PSA.",
    fil: "Lahat ng barangay ng Lungsod ng Valenzuela ayon sa distrito, batay sa valenzuela.gov.ph at sa code ng PSA.",
  },
  searchBarangays: { en: "Search barangays…", fil: "Maghanap ng barangay…" },
  bothDistricts: { en: "Both districts", fil: "Dalawang distrito" },
  psgcCode: { en: "PSGC code", fil: "PSGC code" },
  officialList: { en: "Official list", fil: "Opisyal na listahan" },
  barangaysResult: { en: "{n} of 33 barangays", fil: "{n} sa 33 barangay" },

  emergencyTitle: { en: "Emergency & Safety", fil: "Emergency at Kaligtasan" },
  emergencySub: {
    en: "Every number below is listed on the official City Government of Valenzuela website. Tap to call.",
    fil: "Lahat ng numero sa ibaba ay mula sa opisyal na website ng Pamahalaang Lungsod ng Valenzuela. Pindutin para tumawag.",
  },
  source: { en: "Source", fil: "Pinagmulan" },
  floodTitle: { en: "Tullahan River & flood preparedness", fil: "Ilog Tullahan at paghahanda sa baha" },
  floodBody: {
    en: "The Tullahan River runs along Valenzuela's southern boundary. One Valenzuela does not publish live water levels or weather readings — follow PAGASA and the city's ALERT Center for official advisories.",
    fil: "Dumadaloy ang Ilog Tullahan sa katimugang hangganan ng Valenzuela. Hindi naglalathala ang One Valenzuela ng live na lebel ng tubig o panahon — sundan ang PAGASA at ang ALERT Center ng lungsod para sa opisyal na abiso.",
  },
  floodTipsTitle: { en: "Before and during heavy rain", fil: "Bago at habang malakas ang ulan" },
  pagasa: { en: "PAGASA advisories", fil: "Abiso ng PAGASA" },

  discoverTitle: { en: "Discover Valenzuela", fil: "Tuklasin ang Valenzuela" },
  discoverSub: {
    en: "Heritage churches, museums, parks and civic landmarks — photographed by Wikimedia Commons contributors.",
    fil: "Makasaysayang simbahan, museo, parke at palatandaan — kuha ng mga kontribyutor ng Wikimedia Commons.",
  },
  photoBy: { en: "Photo", fil: "Larawan" },
  visitSite: { en: "Official page", fil: "Opisyal na pahina" },
  noPhoto: { en: "No freely licensed photo available yet", fil: "Wala pang malayang lisensiyadong larawan" },
  photoCredits: { en: "Photo credits", fil: "Kredito sa larawan" },
  photoReuse: {
    en: "Photos are resized for the web and otherwise unmodified. Reuse them under the same Creative Commons licence with attribution to the original authors.",
    fil: "Pinaliit lamang ang mga larawan para sa web at hindi binago. Gamitin muli ang mga ito sa ilalim ng parehong lisensiyang Creative Commons na may kredito sa orihinal na may-akda.",
  },

  openDataTitle: { en: "Open Data & Sources", fil: "Open Data at Pinagmulan" },
  openDataSub: {
    en: "Every figure on One Valenzuela traces back to one of these public sources.",
    fil: "Ang bawat datos sa One Valenzuela ay nagmula sa mga pampublikong source na ito.",
  },
  groupCensus: { en: "Census & geography", fil: "Census at heograpiya" },
  groupCity: { en: "City government", fil: "Pamahalaang lungsod" },
  groupNational: { en: "National agencies", fil: "Pambansang ahensiya" },
  groupMedia: { en: "Media", fil: "Media" },
  datasetsTitle: { en: "Datasets on this portal", fil: "Datos sa portal na ito" },

  aboutTitle: { en: "About One Valenzuela", fil: "Tungkol sa One Valenzuela" },
  disclaimerTitle: { en: "Independent & citizen-led", fil: "Malaya at pinamumunuan ng mamamayan" },
  disclaimerBody: {
    en: "One Valenzuela is an independent, citizen-led community portal by Miguel Lawrence. It is not an official website of the City Government of Valenzuela. For official transactions, always refer to valenzuela.gov.ph.",
    fil: "Ang One Valenzuela ay isang malaya at pinamumunuan ng mamamayang community portal ni Miguel Lawrence. Hindi ito opisyal na website ng Pamahalaang Lungsod ng Valenzuela. Para sa opisyal na transaksiyon, laging sumangguni sa valenzuela.gov.ph.",
  },
  dataPolicyTitle: { en: "Data policy", fil: "Patakaran sa datos" },
  dataPolicyBody: {
    en: "No fabricated data: population comes from the PSA 2024 Census, barangays from valenzuela.gov.ph and the PSA PSGC, and hotlines from valenzuela.gov.ph. There are no live weather or water-level numbers on this site.",
    fil: "Walang gawa-gawang datos: ang populasyon ay mula sa PSA 2024 Census, ang barangay ay mula sa valenzuela.gov.ph at PSA PSGC, at ang hotline ay mula sa valenzuela.gov.ph. Walang live na datos ng panahon o lebel ng tubig sa site na ito.",
  },
  footerDisclaimer: {
    en: "Independent citizen-led portal by Miguel Lawrence. Not an official City Government of Valenzuela website.",
    fil: "Malayang portal ng mamamayan ni Miguel Lawrence. Hindi opisyal na website ng Pamahalaang Lungsod ng Valenzuela.",
  },
  footerCredits: { en: "Photos & credits", fil: "Larawan at kredito" },
  skipToContent: { en: "Skip to content", fil: "Lumaktaw sa nilalaman" },
  notFoundTitle: { en: "Page not found", fil: "Hindi nahanap ang pahina" },
  notFoundBody: { en: "Try searching or head back home.", fil: "Subukang maghanap o bumalik sa home." },
  backHome: { en: "Back to home", fil: "Bumalik sa home" },
});

export type DictKey = keyof typeof DICT;
