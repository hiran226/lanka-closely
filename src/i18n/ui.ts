// UI strings for every language the site is published in, plus small helpers for
// language-aware paths. English pages live at /, Sinhala pages at /si/ with the same paths.
// Keys ending in "Html" contain inline markup and must be rendered with set:html.

export type Lang = 'en' | 'si';
export const LANGS: Lang[] = ['en', 'si'];
export const DEFAULT_LANG: Lang = 'en';

/** Value for <html lang>, hreflang and JSON-LD inLanguage. */
export const htmlLang: Record<Lang, string> = { en: 'en-GB', si: 'si' };
export const hreflang: Record<Lang, string> = { en: 'en', si: 'si' };
export const ogLocale: Record<Lang, string> = { en: 'en_GB', si: 'si_LK' };

/** The language of a page, from its URL. */
export function langFromUrl(url: URL | string): Lang {
  const p = typeof url === 'string' ? url : url.pathname;
  return /^\/si(\/|$)/.test(p) ? 'si' : 'en';
}

/** Path of a site-internal link in the given language. External links and anchors pass through. */
export function localize(lang: Lang, path: string): string {
  if (lang === 'en' || !path.startsWith('/') || path.startsWith('//')) return path;
  if (/^\/si(\/|$|[?#])/.test(path)) return path;
  return `/si${path}`;
}

/** The English path of any page path. */
export function unlocalize(path: string): string {
  return path.replace(/^\/si(?=\/|$|[?#])/, '') || '/';
}

/** The same page in each language. */
export function alternates(pathname: string): Record<Lang, string> {
  const en = unlocalize(pathname);
  return { en, si: localize('si', en) };
}

export const REGIONS = ['Northern', 'North Central', 'North Western', 'Eastern', 'Central', 'Uva', 'Sabaragamuwa', 'Western', 'Southern'] as const;
export const LAYERS = ['Buddhist', 'Hindu', 'Muslim', 'Christian', 'Royal', 'Water', 'Colonial', 'Plantation'] as const;

const regionSi: Record<string, string> = {
  Northern: 'උතුරු', 'North Central': 'උතුරු මැද', 'North Western': 'වයඹ', Eastern: 'නැගෙනහිර', Central: 'මධ්‍යම',
  Uva: 'ඌව', Sabaragamuwa: 'සබරගමුව', Southern: 'දකුණු', Western: 'බස්නාහිර',
};
const layerSi: Record<string, string> = {
  Buddhist: 'බෞද්ධ', Hindu: 'හින්දු', Muslim: 'මුස්ලිම්', Christian: 'ක්‍රිස්තියානි', Royal: 'රාජකීය', Water: 'ජල',
  Colonial: 'යටත්විජිත', Plantation: 'වතු',
};
/** Province name, e.g. "North Central" / "උතුරු මැද". */
export const regionName = (lang: Lang, r: string) => (lang === 'si' ? regionSi[r] ?? r : r);
/** "North Central province" / "උතුරු මැද පළාත". */
export const provinceName = (lang: Lang, r: string) => (lang === 'si' ? `${regionSi[r] ?? r} පළාත` : `${r} province`);
export const layerName = (lang: Lang, l: string) => (lang === 'si' ? layerSi[l] ?? l : l);

const en = {
  siteName: 'Sri Lanka in Detail',
  defaultTitle: "Sri Lanka in Detail: a field guide to the island's heritage",
  defaultDescription: "A field guide to the details of Sri Lanka's places: the moonstones, guardstones, stupas, tanks, gopurams, mosques and gateways that make them mean something.",
  skip: 'Skip to content',
  homeAria: 'Sri Lanka in Detail home page',
  brandHtml: 'Sri Lanka <em>in Detail</em>',
  navDetails: 'Details',
  navPlaces: 'Places',
  navEtiquette: 'Cultural Etiquette',
  navAbout: 'About',
  navMain: 'Main',
  menu: 'Menu',
  menuNav: 'Menu',
  theme: 'Switch colour theme',
  placesByProvince: 'Places by province',
  langSwitch: 'සිංහල',
  langSwitchAria: 'මෙම පිටුව සිංහලෙන් කියවන්න (Read this page in Sinhala)',
  breadcrumb: 'Breadcrumb',
  home: 'Home',
  footLine: "A field guide to the details that make Sri Lanka's places legible. Look through it before you go; open it when you're standing there.",
  footNav: 'Footer',
  footExplore: 'Explore',
  footDetails: 'The details',
  footPlaces: 'Places and map',
  footEtiquette: 'Cultural etiquette',
  footAbout: 'About & sources',
  footCredits: 'Image credits',
  footProvinces: 'Provinces',
  footDetailsH: 'Details',
  footNote: 'A personal, non-commercial project. Most photographs come from Wikimedia Commons under the licences credited on each page; the rest are our own. Facts are sourced; interpretations that scholars dispute are marked as such.',
  privacy: 'Privacy',
  terms: 'Terms of use',
  cookieSettings: 'Cookie settings',
  backToTop: 'Back to top',

  // quick search
  searchAria: 'Search details and places',
  searchTitle: 'Search (press /)',
  search: 'Search',
  searchPlaceholder: 'Search details and places: moonstone, Kandy, fort…',
  searchShort: 'Search details and places',
  searchClose: 'Close search',
  searchMove: '↑ ↓ to move',
  searchOpen: 'Enter to open',
  searchTypeDetail: 'Detail',
  searchTypePlace: 'Place',
  searchEmpty: 'Nothing found for “{q}”. Try a place name or a detail like stupa or fort.',

  // offline
  offEyebrow: 'Take it with you',
  offTitleHtml: "Phone signal fades at the ruins. <em>This guide doesn't have to.</em>",
  offText: "Save every detail page, the map and the etiquette notes to this phone before you set off. It takes a few megabytes, and you can still tick off what you spot when you're offline.",
  offBtn: 'Save for offline',
  offUnsupported: 'This browser can’t save pages for offline use.',
  offSaved: 'Saved on this device. Tap again to refresh it.',
  offBlocked: 'This browser won’t let websites work offline (private mode can block it).',
  offSaving: 'Saving… {p}%',
  offDone: 'Saved. The whole guide now works without a signal.',
  offFail: 'Couldn’t finish saving. Check your connection and try again.',

  // consent
  consentAria: 'Cookie choice',
  consentText: 'Can we use Google Analytics cookies to see which pages help people most? Nothing loads unless you agree.',
  consentDecline: 'Decline',
  consentAccept: 'Accept',

  // shared labels
  all: 'All',
  detailNo: 'Detail {no}',
  detailOf: 'Detail {no} of {total}',
  unesco: 'UNESCO',
  unescoWH: 'UNESCO World Heritage',
  photo: 'Photo:',
  viewLarger: 'View larger',
  closeViewer: 'Close photo viewer',
  prevPhoto: 'Previous photo',
  nextPhoto: 'Next photo',
  photoOf: '{i} of {n}',
  photosOf: 'Photos of {name}',
  mapLabel: 'Map of Sri Lanka showing where to see each detail',
  pinDetails: '{name}: {n} details',
  pinDetail: '{name}: 1 detail',
  sources: 'Sources',
  etiquetteLink: 'Cultural etiquette',
  bestExample: '★ Best example',
  bestOnIsland: '★ Best example on the island',
  bestOnIslandTitle: 'Best example on the island',

  // homepage
  homeHeroLabel: 'A field guide to Sri Lanka',
  homeHeroTitleHtml: 'Notice what others <em>walk&nbsp;past.</em>',
  homeLede: "Guidebooks tell you where to go in Sri Lanka. This one shows you what you're looking at when you get there: the carved thresholds, guardian stones, brick mountains, ancient tanks, painted towers and quiet details that repeat across the island, and what they meant to the people who made them.",
  homeBrowse: 'Browse the details',
  homeExplore: 'Explore the places',
  homeStatsAria: 'The guide in numbers',
  homeStatDetails: 'details that recur across the island',
  homeStatPlaces: 'places, each with its own page',
  homeStatProvinces: 'provinces, Jaffna to the deep south',
  homeStatLayers: 'layers of history: Buddhist, Hindu, Muslim, royal, water, colonial, tea',
  homeGuideEyebrow: 'The field guide',
  homeDetailsTitle: 'The details',
  homeDetailsIntro: '{n} details that recur across the island. Each one covers what to look for, what it meant, how it changed, the usual misreadings, and where the best examples are.',
  homeFilterAria: 'Filter details by layer',
  homeShowAll: 'Show all {n} details',
  homeMapEyebrow: 'Where to look',
  homeMapTitle: '{n} places, from Jaffna to Galle.',
  homeMapText: "Every place has its own page: the story, the details to find there, and how to visit with respect. The map pulls them together, so you can see what's worth noticing on a route you've already planned.",
  homeOpenMap: 'Open the map',
  homeLogTitle: 'Your field log',
  homeLogNote: 'Kept in this browser only. Tick features off on each detail page as you find them.',
  homeBeginEyebrow: 'Detail 01 · a first lesson',
  homeBeginTitleHtml: 'Every staircase begins with a&nbsp;lesson.',
  homeBeginIntroHtml: "At the foot of the steps into an ancient shrine you'll find a carved half-moon: the <em>sandakada pahana</em>, or moonstone. Most visitors photograph it and walk on. Look closer instead, ring by ring from the outside in, the way your feet approach it.",
  homeBeginMore: 'The full moonstone page, with the best places to see one',
  homeQuote: '“…otherwise all you see is brick and stone.”',
  homeQuoteBy: "A visitor's review of Anuradhapura, Tripadvisor",
  homeWhyTitle: 'Why this guide exists',
  homeWhy1: "Sri Lanka's travel websites are organised by place: what to see in Kandy, or ten things to do in Galle. Interpretation is left to signboards and hired guides, and studies of visitors at the ancient cities keep finding the same gap. People enjoy these sites more when they understand them.",
  homeWhy2Html: 'So this guide is organised by <em>detail</em>. Learn a moonstone once and you\'ll recognise it at Anuradhapura, Polonnaruwa and a village temple you didn\'t plan to visit. The aim is to give the island\'s Buddhist, Hindu, Muslim, colonial and plantation histories their own vocabulary, so that none of them is flattened into a single "heritage".',
  homeSaveAria: 'Save for offline',

  // layer tiles
  ltEyebrow: 'Ways in',
  ltTitleHtml: '{n} layers of history, <em>one island.</em>',
  ltIntro: 'Choose a layer to see the details that belong to it.',
  ltCount1: '1 detail',
  ltCountN: '{n} details',
  ltAlt: '{layer} heritage in Sri Lanka',
  ltBuddhist: 'Stupas, moonstones, image houses and painted caves.',
  ltRoyal: 'Citadels, audience halls and the art of kings.',
  ltWater: 'Tanks and pools that fed a civilisation.',
  ltHindu: 'Kovils and towering gateways to the gods.',
  ltMuslim: 'Mosques of the coast and the old trade routes.',
  ltColonial: 'Forts, gates and churches of three empires.',
  ltPlantation: 'Tea country and the people who made it.',

  // place strip
  psEyebrow: 'The places',
  psTitleHtml: 'Pick a province, <em>then look closer.</em>',
  psTabsAria: 'Show places by province',
  psLeft: 'Scroll places left',
  psRight: 'Scroll places right',
  psAll: 'All places, with map and search',

  // detail page
  dLayer: 'Layer',
  dPeriod: 'Period',
  dFieldNotes: 'Field notes',
  dLookFor: 'Look for',
  dSavedLocal: 'saved on this device only',
  dDiagram: 'Interactive diagram',
  dRingByRing: 'Ring by ring',
  dTakeApart: 'Take one apart',
  dMorePhotos: 'More photographs',
  dGalleryLabel: 'Photos of the {title}',
  dCorrecting: 'Correcting the record',
  dMisreadings: 'Common misreadings',
  dYouMayHear: 'You may hear',
  dCloser: 'Closer to the truth',
  dFieldLocations: 'Field locations',
  dWhereToSee: 'Where to see it',
  dMap: 'Map',
  dOnMap: 'On the map',
  dMapLabel: 'Where to see the {title}',
  dTapPin: 'Tap a pin to open the place.',
  dRespect: 'Looking respectfully',
  dPager: 'Details',
  dFinished: 'Finished →',
  dWhereToLook: 'Where to look',

  // place page
  pWhat: 'What',
  pWhen: 'When',
  pWhere: 'Where',
  pOpenMapsLower: 'open in maps',
  pOpenMaps: 'Open in maps',
  pStatus: 'Status',
  pCoords: 'Coordinates',
  pOnGround: 'On the ground',
  pWhatToSee: 'What to see',
  pBeforeYouGo: 'Before you go',
  pOnMapAria: '{name} on the map',
  pMapLabel: '{name} and nearby places',
  pDetailsHereHtml: 'Details to find <em>here</em>',
  pGallery: 'Gallery',
  pMoreOfHtml: 'More of <em>{name}</em>',
  pCloseBy: 'Close by',
  pNearby: 'Nearby places',
  pKmNote: 'Distances are straight-line, not by road.',
  pKmAway: '{kind} · about {km} km away',
  pPlaces: 'Places',

  // where to look
  wTitle: 'Places',
  wDescription: 'Heritage places across Sri Lanka, from Jaffna to Galle: the story of each, the details worth finding there, and how to visit with respect.',
  wEyebrow: 'Places · north to south',
  wTitleHtml: 'The island, <em>detail by detail.</em>',
  wIntro: '{n} places, each with its story, the details worth finding there and how to visit. Choose a pin, a layer or a province, or search by name.',
  wSearch: 'Search places',
  wPlaceholder: 'Kandy, stupa, fort…',
  wMatching: 'Matching places',
  wLayer: 'Layer',
  wProvince: 'Province',
  wAllProvinces: 'All provinces',
  wCount1: '1 place',
  wCountN: '{n} places',
  wMapCredit: 'Base map: NordNordWest, Wikimedia Commons, CC BY-SA 3.0 DE',
  wFullPage: 'The full {name} page',
  wNoMatch: 'No places match “{q}”. Try a town, a province or a detail like stupa or fort.',
  wShowAllN: 'Show all {n} places in the list ↓',
  wShowIt: 'Show it in the list ↓',
  wShowThem: 'Show them in the list ↓',
  wCollection: 'Places',

  // etiquette
  eTitle: 'Cultural etiquette',
  eDescription: "Etiquette for looking closely at Sri Lanka's temples, kovils and heritage sites: shoes, clothing, Buddha images, photography and more.",
  eHeadingHtml: 'Looking closely is a&nbsp;privilege, <em>not a&nbsp;right.</em>',
  eIntro: "Most of what this guide describes is still in use. A moonstone is a step someone climbs to pray, a gopuram is the gate to a working temple, and a line room is somebody's home. These notes are the courtesies that keep looking from turning into intruding.",
  eNote: 'Rules differ between sites and change over time, so follow the signboards and the custodians first. Sources: Central Cultural Fund visitor guidance; Rough Guides; srilankatrip.com; traveldojo; Sri Lanka Department of Immigration and Emigration.',

  // legal
  lastUpdated: 'Last updated {date}',

  // 404
  nfTitle: 'Not found',
  nfEyebrow: '404 · Off the map',
  nfHeading: 'This step leads nowhere.',
  nfTextHtml: 'The page you wanted isn\'t here. Go back to <a href="{details}">the details</a> or <a href="{map}">the map</a>.',

  // moonstone diagram
  msAria: 'Interactive moonstone diagram. Choose a ring to read its meaning.',
  msKeysAria: 'Moonstone rings, outside in',
  msRingOf: 'Ring {n} of 5 · outside in',
  msPrev: 'Previous ring',
  msNext: 'Next ring',
  msCaveat: 'After Senarath Paranavitana. It is the best-known reading, not a settled one. Other scholars see only auspicious ornament.',

  // stupa diagram
  stAria: 'Annotated stupa profile',
  stAnatomy: 'Anatomy · tap a part',
  stIntro: 'Six parts, read from the ground up or the sky down. Pick one.',
  stShapes: 'Six classical dome shapes',
  stShapeAria: 'Dome shape',
};

export type UIKey = keyof typeof en;

const si: Record<UIKey, string> = {
  siteName: 'Sri Lanka in Detail',
  defaultTitle: 'Sri Lanka in Detail: දිවයිනේ උරුමය සඳහා ක්ෂේත්‍ර මාර්ගෝපදේශයක්',
  defaultDescription: 'ශ්‍රී ලංකාවේ ස්ථාන අර්ථවත් කරන සඳකඩ පහණ, මුරගල්, දාගැබ්, වැව්, ගෝපුර, මුස්ලිම් පල්ලි සහ දොරටු වැනි විස්තර හඳුන්වා දෙන ක්ෂේත්‍ර මාර්ගෝපදේශයක්.',
  skip: 'අන්තර්ගතයට යන්න',
  homeAria: 'Sri Lanka in Detail මුල් පිටුව',
  brandHtml: 'Sri Lanka <em>in Detail</em>',
  navDetails: 'විස්තර',
  navPlaces: 'ස්ථාන',
  navEtiquette: 'ආචාර විධි',
  navAbout: 'පිළිබඳව',
  navMain: 'ප්‍රධාන',
  menu: 'මෙනුව',
  menuNav: 'මෙනුව',
  theme: 'වර්ණ තේමාව මාරු කරන්න',
  placesByProvince: 'පළාත් අනුව ස්ථාන',
  langSwitch: 'English',
  langSwitchAria: 'Read this page in English (මෙම පිටුව ඉංග්‍රීසියෙන් කියවන්න)',
  breadcrumb: 'ඔබ සිටින තැන',
  home: 'මුල් පිටුව',
  footLine: 'ශ්‍රී ලංකාවේ ස්ථාන තේරුම් ගැනීමට උපකාර වන විස්තර සඳහා ක්ෂේත්‍ර මාර්ගෝපදේශයක්. යාමට පෙර කියවා බලන්න. එතැන සිටගෙන සිටින විට විවෘත කරන්න.',
  footNav: 'පාදකය',
  footExplore: 'ගවේෂණය',
  footDetails: 'විස්තර',
  footPlaces: 'ස්ථාන සහ සිතියම',
  footEtiquette: 'සංස්කෘතික ආචාර විධි',
  footAbout: 'පිළිබඳව සහ මූලාශ්‍ර',
  footCredits: 'ඡායාරූප හිමිකම්',
  footProvinces: 'පළාත්',
  footDetailsH: 'විස්තර',
  footNote: 'මෙය පුද්ගලික, වාණිජ නොවන ව්‍යාපෘතියකි. බොහෝ ඡායාරූප Wikimedia Commons වෙතින් ලබාගත් ඒවා වන අතර, ඒ ඒ පිටුවේ සඳහන් බලපත්‍ර යටතේ භාවිත කෙරේ. ඉතිරි ඡායාරූප අපගේම ය. කරුණු මූලාශ්‍ර සහිතව දැක්වේ. විද්වතුන් අතර මතභේද ඇති අර්ථකථන එලෙසම සලකුණු කර ඇත.',
  privacy: 'රහස්‍යතාව',
  terms: 'භාවිත නියම',
  cookieSettings: 'කුකී සැකසුම්',
  backToTop: 'ඉහළට',

  searchAria: 'විස්තර සහ ස්ථාන සොයන්න',
  searchTitle: 'සොයන්න (/ ඔබන්න)',
  search: 'සොයන්න',
  searchPlaceholder: 'විස්තර සහ ස්ථාන සොයන්න: සඳකඩ පහණ, මහනුවර, කොටුව…',
  searchShort: 'විස්තර සහ ස්ථාන සොයන්න',
  searchClose: 'සෙවීම වසන්න',
  searchMove: '↑ ↓ ගමන් කිරීමට',
  searchOpen: 'විවෘත කිරීමට Enter',
  searchTypeDetail: 'විස්තරය',
  searchTypePlace: 'ස්ථානය',
  searchEmpty: '“{q}” සඳහා කිසිවක් හමු නොවීය. ස්ථානයක නමක් හෝ දාගැබ, කොටුව වැනි විස්තරයක් උත්සාහ කරන්න.',

  offEyebrow: 'ඔබ සමඟ රැගෙන යන්න',
  offTitleHtml: 'නටබුන් අතරදී දුරකථන සංඥා දුර්වල වෙයි. <em>මේ මාර්ගෝපදේශය එසේ වීමට අවශ්‍ය නැත.</em>',
  offText: 'පිටත් වීමට පෙර සියලු විස්තර පිටු, සිතියම සහ ආචාර විධි සටහන් මේ දුරකථනයේ සුරකින්න. ඒ සඳහා ගත වන්නේ මෙගාබයිට් කිහිපයක් පමණි. අන්තර්ජාලය නැති විටත් ඔබ දකින දේ සලකුණු කළ හැකිය.',
  offBtn: 'නොබැඳි භාවිතයට සුරකින්න',
  offUnsupported: 'මෙම බ්‍රව්සරයට නොබැඳි භාවිතය සඳහා පිටු සුරැකිය නොහැක.',
  offSaved: 'මෙම උපාංගයේ සුරැකී ඇත. යාවත්කාලීන කිරීමට නැවත ඔබන්න.',
  offBlocked: 'මෙම බ්‍රව්සරය වෙබ් අඩවිවලට නොබැඳිව ක්‍රියා කිරීමට ඉඩ නොදේ (පුද්ගලික මාදිලිය එය අවහිර කළ හැක).',
  offSaving: 'සුරකිමින්… {p}%',
  offDone: 'සුරැකුණා. දැන් සංඥා නැතිවත් සම්පූර්ණ මාර්ගෝපදේශය ක්‍රියා කරයි.',
  offFail: 'සුරැකීම අවසන් කළ නොහැකි විය. සම්බන්ධතාව පරීක්ෂා කර නැවත උත්සාහ කරන්න.',

  consentAria: 'කුකී තේරීම',
  consentText: 'වැඩිපුරම ප්‍රයෝජනවත් වන පිටු මොනවාදැයි දැන ගැනීමට Google Analytics කුකීස් භාවිත කිරීමට අපට අවසර දෙනවාද? ඔබ එකඟ නොවන්නේ නම් කිසිවක් පූරණය නොවේ.',
  consentDecline: 'ප්‍රතික්ෂේප කරන්න',
  consentAccept: 'පිළිගන්න',

  all: 'සියල්ල',
  detailNo: 'විස්තරය {no}',
  detailOf: 'විස්තර {total}න් {no}',
  unesco: 'යුනෙස්කෝ',
  unescoWH: 'යුනෙස්කෝ ලෝක උරුම ස්ථානය',
  photo: 'ඡායාරූපය:',
  viewLarger: 'විශාලව බලන්න',
  closeViewer: 'ඡායාරූප දසුන වසන්න',
  prevPhoto: 'පෙර ඡායාරූපය',
  nextPhoto: 'ඊළඟ ඡායාරූපය',
  photoOf: '{n}න් {i}',
  photosOf: '{name} ඡායාරූප',
  mapLabel: 'එක් එක් විස්තරය දැකිය හැකි තැන් පෙන්වන ශ්‍රී ලංකා සිතියම',
  pinDetails: '{name}: විස්තර {n}',
  pinDetail: '{name}: විස්තර 1',
  sources: 'මූලාශ්‍ර',
  etiquetteLink: 'සංස්කෘතික ආචාර විධි',
  bestExample: '★ හොඳම උදාහරණය',
  bestOnIsland: '★ දිවයිනේ හොඳම උදාහරණය',
  bestOnIslandTitle: 'දිවයිනේ හොඳම උදාහරණය',

  homeHeroLabel: 'ශ්‍රී ලංකාව සඳහා ක්ෂේත්‍ර මාර්ගෝපදේශයක්',
  homeHeroTitleHtml: 'අන් අය නොදැක <em>යන දේ දකින්න.</em>',
  homeLede: 'ශ්‍රී ලංකාවේ කොහේ යා යුතුදැයි මාර්ගෝපදේශ පොත් ඔබට කියයි. ඔබ එතැනට ගිය විට ඔබ දකින්නේ කුමක්දැයි මෙය පෙන්වයි: කැටයම් කළ එළිපත්, මුරගල්, ගඩොල් කඳු, පැරණි වැව්, සිතුවම් කළ කුළුණු සහ දිවයින පුරා නැවත නැවත හමුවන නිහඬ විස්තර, සහ ඒවා තැනූ මිනිසුන්ට ඒවායේ අරුත කුමක් වීද යන්න.',
  homeBrowse: 'විස්තර පිරික්සන්න',
  homeExplore: 'ස්ථාන ගවේෂණය කරන්න',
  homeStatsAria: 'අංකවලින් මාර්ගෝපදේශය',
  homeStatDetails: 'දිවයින පුරා නැවත නැවත හමුවන විස්තර',
  homeStatPlaces: 'ස්ථාන, සෑම එකකටම වෙනම පිටුවක් සමඟ',
  homeStatProvinces: 'පළාත්, යාපනයේ සිට දකුණු කෙළවර දක්වා',
  homeStatLayers: 'ඉතිහාසයේ ස්තර: බෞද්ධ, හින්දු, මුස්ලිම්, රාජකීය, ජල, යටත්විජිත, තේ',
  homeGuideEyebrow: 'ක්ෂේත්‍ර මාර්ගෝපදේශය',
  homeDetailsTitle: 'විස්තර',
  homeDetailsIntro: 'දිවයින පුරා නැවත නැවත හමුවන විස්තර {n}ක්. සෑම එකකින්ම සොයා බැලිය යුතු දේ, එහි අරුත, එය වෙනස් වූ ආකාරය, සුලභ වැරදි අර්ථකථන සහ හොඳම උදාහරණ ඇති තැන් ආවරණය කෙරේ.',
  homeFilterAria: 'ස්තරය අනුව විස්තර පෙරන්න',
  homeShowAll: 'විස්තර {n}ම පෙන්වන්න',
  homeMapEyebrow: 'බැලිය යුතු තැන්',
  homeMapTitle: 'යාපනයේ සිට ගාල්ල දක්වා ස්ථාන {n}ක්.',
  homeMapText: 'සෑම ස්ථානයකටම තමන්ගේම පිටුවක් ඇත: එහි කතාව, එහි සොයාගත හැකි විස්තර සහ ගෞරවයෙන් යුතුව එහි යා යුතු ආකාරය. සිතියම ඒවා එකට ගෙන එයි. එවිට ඔබ දැනටමත් සැලසුම් කළ ගමන් මාර්ගයේ අවධානය යොමු කළ යුතු දේ ඔබට දැකගත හැකිය.',
  homeOpenMap: 'සිතියම විවෘත කරන්න',
  homeLogTitle: 'ඔබේ ක්ෂේත්‍ර සටහන',
  homeLogNote: 'මෙම බ්‍රව්සරයේ පමණක් තබා ගැනේ. ලක්ෂණ හමු වන විට එක් එක් විස්තර පිටුවේ ඒවා සලකුණු කරන්න.',
  homeBeginEyebrow: 'විස්තරය 01 · පළමු පාඩම',
  homeBeginTitleHtml: 'සෑම පඩිපෙළක්ම ආරම්භ වන්නේ පාඩමකිනි.',
  homeBeginIntroHtml: 'පැරණි සිද්ධස්ථානයකට නගින පඩිපෙළ පාමුල ඔබට කැටයම් කළ අඩ සඳක් හමුවේ: <em>සඳකඩ පහණ</em>. බොහෝ සංචාරකයෝ එය ඡායාරූපයට ගෙන ඉදිරියට යති. ඒ වෙනුවට, ඔබේ පාද එයට ළං වන ආකාරයටම, පිටත සිට ඇතුළට වළල්ලෙන් වළල්ල සමීපව බලන්න.',
  homeBeginMore: 'සඳකඩ පහණක් දැකිය හැකි හොඳම තැන් සමඟ සම්පූර්ණ සඳකඩ පහණ පිටුව',
  homeQuote: '“…නැතිනම් ඔබ දකින්නේ ගඩොල් සහ ගල් පමණි.”',
  homeQuoteBy: 'අනුරාධපුරය ගැන සංචාරකයෙකුගේ සමාලෝචනයක්, Tripadvisor',
  homeWhyTitle: 'මේ මාර්ගෝපදේශය ඇයි',
  homeWhy1: 'ශ්‍රී ලංකාවේ සංචාරක වෙබ් අඩවි සකසා ඇත්තේ ස්ථාන අනුවය: මහනුවර බැලිය යුතු දේ, නැතිනම් ගාල්ලේ කළ යුතු දේවල් දහයක්. අර්ථකථනය නාම පුවරුවලට සහ කුලියට ගත් මඟපෙන්වන්නන්ට භාර කර ඇත. පැරණි නගරවලට පැමිණෙන අමුත්තන් පිළිබඳ අධ්‍යයනවලින් නැවත නැවතත් හෙළි වන්නේ එකම හිඩැසයි. මිනිසුන් මෙම ස්ථාන වඩාත් රස විඳින්නේ ඒවා තේරුම් ගත් විටය.',
  homeWhy2Html: 'එබැවින් මෙම මාර්ගෝපදේශය සකසා ඇත්තේ <em>විස්තර</em> අනුවය. සඳකඩ පහණක් එක් වරක් හඳුනාගත් පසු, අනුරාධපුරයේදීත්, පොළොන්නරුවේදීත්, ඔබ යාමට සැලසුම් නොකළ ගමේ විහාරයකදීත් ඔබ එය හඳුනා ගනු ඇත. අරමුණ වන්නේ දිවයිනේ බෞද්ධ, හින්දු, මුස්ලිම්, යටත්විජිත සහ වතු ඉතිහාසයන්ට තමන්ගේම වචන මාලාවක් ලබා දීමයි. එවිට ඒ කිසිවක් තනි "උරුමයක්" බවට සමතලා නොවේ.',
  homeSaveAria: 'නොබැඳි භාවිතයට සුරකින්න',

  ltEyebrow: 'ඇතුළු වීමට මාර්ග',
  ltTitleHtml: 'ඉතිහාසයේ ස්තර {n}ක්, <em>එක් දිවයිනක්.</em>',
  ltIntro: 'එයට අයත් විස්තර බැලීමට ස්තරයක් තෝරන්න.',
  ltCount1: 'විස්තර 1',
  ltCountN: 'විස්තර {n}',
  ltAlt: 'ශ්‍රී ලංකාවේ {layer} උරුමය',
  ltBuddhist: 'දාගැබ්, සඳකඩ පහණ, පිළිම ගෙවල් සහ සිතුවම් සහිත ගුහා.',
  ltRoyal: 'බලකොටු, රාජ සභා ශාලා සහ රජවරුන්ගේ කලාව.',
  ltWater: 'ශිෂ්ටාචාරයක් පෝෂණය කළ වැව් සහ පොකුණු.',
  ltHindu: 'කෝවිල් සහ දෙවියන් වෙත යන උස් ගෝපුර දොරටු.',
  ltMuslim: 'වෙරළබඩ සහ පැරණි වෙළඳ මාර්ගවල මුස්ලිම් පල්ලි.',
  ltColonial: 'අධිරාජ්‍ය තුනක බලකොටු, දොරටු සහ දේවස්ථාන.',
  ltPlantation: 'තේ රට සහ එය නිර්මාණය කළ මිනිසුන්.',

  psEyebrow: 'ස්ථාන',
  psTitleHtml: 'පළාතක් තෝරන්න, <em>ඉන්පසු සමීපව බලන්න.</em>',
  psTabsAria: 'පළාත අනුව ස්ථාන පෙන්වන්න',
  psLeft: 'ස්ථාන වමට අනුචලනය කරන්න',
  psRight: 'ස්ථාන දකුණට අනුචලනය කරන්න',
  psAll: 'සිතියම සහ සෙවීම සමඟ සියලු ස්ථාන',

  dLayer: 'ස්තරය',
  dPeriod: 'යුගය',
  dFieldNotes: 'ක්ෂේත්‍ර සටහන්',
  dLookFor: 'සොයා බලන්න',
  dSavedLocal: 'මෙම උපාංගයේ පමණක් සුරැකේ',
  dDiagram: 'අන්තර්ක්‍රියාකාරී රූපසටහන',
  dRingByRing: 'වළල්ලෙන් වළල්ල',
  dTakeApart: 'කොටස් වෙන් කර බලන්න',
  dMorePhotos: 'තවත් ඡායාරූප',
  dGalleryLabel: '{title} ඡායාරූප',
  dCorrecting: 'වාර්තාව නිවැරදි කිරීම',
  dMisreadings: 'සුලභ වැරදි අර්ථකථන',
  dYouMayHear: 'ඔබට අසන්නට ලැබිය හැකි දේ',
  dCloser: 'සත්‍යයට සමීපව',
  dFieldLocations: 'ක්ෂේත්‍ර ස්ථාන',
  dWhereToSee: 'දැකිය හැකි තැන්',
  dMap: 'සිතියම',
  dOnMap: 'සිතියමේ',
  dMapLabel: '{title} දැකිය හැකි තැන්',
  dTapPin: 'ස්ථානය විවෘත කිරීමට ලකුණක් ඔබන්න.',
  dRespect: 'ගෞරවයෙන් බැලීම',
  dPager: 'විස්තර',
  dFinished: 'අවසන් →',
  dWhereToLook: 'බැලිය යුතු තැන්',

  pWhat: 'කුමක්ද',
  pWhen: 'කවදාද',
  pWhere: 'කොහේද',
  pOpenMapsLower: 'සිතියමේ විවෘත කරන්න',
  pOpenMaps: 'සිතියමේ විවෘත කරන්න',
  pStatus: 'තත්ත්වය',
  pCoords: 'ඛණ්ඩාංක',
  pOnGround: 'එතැනදී',
  pWhatToSee: 'බැලිය යුතු දේ',
  pBeforeYouGo: 'යාමට පෙර',
  pOnMapAria: 'සිතියමේ {name}',
  pMapLabel: '{name} සහ අසල ස්ථාන',
  pDetailsHereHtml: '<em>මෙහි</em> සොයාගත හැකි විස්තර',
  pGallery: 'ඡායාරූප එකතුව',
  pMoreOfHtml: '<em>{name}</em> තවත් දසුන්',
  pCloseBy: 'ආසන්නයේ',
  pNearby: 'අසල ස්ථාන',
  pKmNote: 'දුර ප්‍රමාණ සරල රේඛීය වේ, මාර්ගය දිගේ නොවේ.',
  pKmAway: '{kind} · කි.මී. {km} පමණ දුරින්',
  pPlaces: 'ස්ථාන',

  wTitle: 'ස්ථාන',
  wDescription: 'යාපනයේ සිට ගාල්ල දක්වා ශ්‍රී ලංකාව පුරා උරුම ස්ථාන: එක් එක් ස්ථානයේ කතාව, එහි සොයාගත යුතු විස්තර සහ ගෞරවයෙන් යුතුව එහි යා යුතු ආකාරය.',
  wEyebrow: 'ස්ථාන · උතුරේ සිට දකුණට',
  wTitleHtml: 'දිවයින, <em>විස්තරයෙන් විස්තරය.</em>',
  wIntro: 'ස්ථාන {n}ක්, එක් එක් ස්ථානයේ කතාව, එහි සොයාගත යුතු විස්තර සහ යා යුතු ආකාරය සමඟ. ලකුණක්, ස්තරයක් හෝ පළාතක් තෝරන්න, නැතිනම් නමින් සොයන්න.',
  wSearch: 'ස්ථාන සොයන්න',
  wPlaceholder: 'මහනුවර, දාගැබ, කොටුව…',
  wMatching: 'ගැළපෙන ස්ථාන',
  wLayer: 'ස්තරය',
  wProvince: 'පළාත',
  wAllProvinces: 'සියලු පළාත්',
  wCount1: 'ස්ථාන 1',
  wCountN: 'ස්ථාන {n}',
  wMapCredit: 'මූලික සිතියම: NordNordWest, Wikimedia Commons, CC BY-SA 3.0 DE',
  wFullPage: 'සම්පූර්ණ {name} පිටුව',
  wNoMatch: '“{q}” ට ගැළපෙන ස්ථාන නැත. නගරයක්, පළාතක් හෝ දාගැබ, කොටුව වැනි විස්තරයක් උත්සාහ කරන්න.',
  wShowAllN: 'ලැයිස්තුවේ ස්ථාන {n}ම පෙන්වන්න ↓',
  wShowIt: 'එය ලැයිස්තුවේ පෙන්වන්න ↓',
  wShowThem: 'ඒවා ලැයිස්තුවේ පෙන්වන්න ↓',
  wCollection: 'ස්ථාන',

  eTitle: 'සංස්කෘතික ආචාර විධි',
  eDescription: 'ශ්‍රී ලංකාවේ විහාර, කෝවිල් සහ උරුම ස්ථාන සමීපව නැරඹීමේදී පිළිපැදිය යුතු ආචාර විධි: පාවහන්, ඇඳුම්, බුද්ධ ප්‍රතිමා, ඡායාරූප ගැනීම සහ තවත් දේ.',
  eHeadingHtml: 'සමීපව බැලීම වරප්‍රසාදයකි, <em>අයිතියක් නොවේ.</em>',
  eIntro: 'මෙම මාර්ගෝපදේශයේ විස්තර කරන බොහෝ දේ අදටත් භාවිතයේ පවතී. සඳකඩ පහණ යනු යමෙකු වැඳුම් පිදුම් සඳහා නගින පඩියකි, ගෝපුරය ක්‍රියාත්මක කෝවිලක දොරටුවයි, ලයිම් කාමරය කෙනෙකුගේ නිවසයි. බැලීම අනවසර ඇතුළුවීමක් බවට පත් නොවී තබා ගන්නා ආචාරශීලී පුරුදු මෙම සටහන්වල ඇත.',
  eNote: 'නීති ස්ථානයෙන් ස්ථානයට වෙනස් වන අතර කාලයත් සමඟ වෙනස් වේ. එබැවින් පළමුව නාම පුවරු සහ භාරකරුවන්ගේ උපදෙස් අනුගමනය කරන්න. මූලාශ්‍ර: මධ්‍යම සංස්කෘතික අරමුදලේ අමුත්තන් සඳහා වූ උපදෙස්; Rough Guides; srilankatrip.com; traveldojo; ශ්‍රී ලංකා ආගමන හා විගමන දෙපාර්තමේන්තුව.',

  lastUpdated: 'අවසන් වරට යාවත්කාලීන කළේ {date}',

  nfTitle: 'පිටුව හමු නොවීය',
  nfEyebrow: '404 · සිතියමෙන් පිටත',
  nfHeading: 'මෙම පඩිය කොතැනකටවත් නොයයි.',
  nfTextHtml: 'ඔබ සෙවූ පිටුව මෙහි නැත. <a href="{details}">විස්තර</a> වෙත හෝ <a href="{map}">සිතියම</a> වෙත ආපසු යන්න.',

  msAria: 'අන්තර්ක්‍රියාකාරී සඳකඩ පහණ රූපසටහන. අරුත කියවීමට වළල්ලක් තෝරන්න.',
  msKeysAria: 'සඳකඩ පහණේ වළලු, පිටත සිට ඇතුළට',
  msRingOf: 'වළලු 5න් {n} · පිටත සිට ඇතුළට',
  msPrev: 'පෙර වළල්ල',
  msNext: 'ඊළඟ වළල්ල',
  msCaveat: 'සෙනරත් පරණවිතානට අනුව. මෙය වඩාත් ප්‍රසිද්ධ අර්ථකථනය මිස, ස්ථිර වූවක් නොවේ. වෙනත් විද්වතුන් මෙහි දකින්නේ මංගල අලංකරණයක් පමණි.',

  stAria: 'සටහන් සහිත දාගැබ් පැතිකඩ',
  stAnatomy: 'ව්‍යුහය · කොටසක් ඔබන්න',
  stIntro: 'කොටස් හයකි. බිම සිට ඉහළට හෝ අහසේ සිට පහළට කියවන්න. එකක් තෝරන්න.',
  stShapes: 'සම්භාව්‍ය ගර්භ හැඩ හය',
  stShapeAria: 'ගර්භයේ හැඩය',
};

export const ui: Record<Lang, Record<UIKey, string>> = { en, si };

/** Translate a key, filling {placeholders}. */
export function t(lang: Lang, key: UIKey, vars: Record<string, string | number> = {}): string {
  const s = ui[lang][key] ?? ui.en[key];
  return s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
}

/** A translator bound to one language. */
export const useT = (lang: Lang) => (key: UIKey, vars?: Record<string, string | number>) => t(lang, key, vars);

const monthsSi = ['ජනවාරි', 'පෙබරවාරි', 'මාර්තු', 'අප්‍රේල්', 'මැයි', 'ජූනි', 'ජූලි', 'අගෝස්තු', 'සැප්තැම්බර්', 'ඔක්තෝබර්', 'නොවැම්බර්', 'දෙසැම්බර්'];
const monthsEn = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
/** "15 December 2026" / "2026 දෙසැම්බර් 15" from an ISO date. */
export function formatDate(lang: Lang, iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return lang === 'si' ? `${y} ${monthsSi[m - 1]} ${d}` : `${d} ${monthsEn[m - 1]} ${y}`;
}
