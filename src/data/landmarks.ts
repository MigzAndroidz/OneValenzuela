import type { Localized } from "@/lib/i18n/types";
import { PHOTOS, type PhotoKey } from "./attributions";

export type Landmark = {
  id: string;
  name: string;
  barangay: string;
  barangaySlug: string;
  photo?: PhotoKey;
  category: Localized;
  description: Localized;
  link?: { label: string; url: string };
};

/**
 * Descriptions are paraphrased from the official "Landmarks" and
 * "Experience Valenzuela" pages on valenzuela.gov.ph unless noted.
 */
export const LANDMARKS: Landmark[] = [
  {
    id: "peoples-park",
    name: "Valenzuela People's Park",
    barangay: "Karuhatan",
    barangaySlug: "karuhatan",
    photo: "peoplesPark",
    category: { en: "Park", fil: "Parke" },
    description: {
      en: "Opened in 2014, this 1.5-hectare urban park has a dancing fountain, gardens, a children's playground, a senior citizens' exercise area and a 400-seat amphitheater. It won the People's Choice Award at the NCCA's 2018 Haligi ng Dangal Awards.",
      fil: "Binuksan noong 2014, ang 1.5-ektaryang parkeng ito ay may dancing fountain, mga hardin, palaruan ng mga bata, exercise area para sa mga senior citizen, at 400-upuang amphitheater. Nanalo ito ng People's Choice Award sa 2018 Haligi ng Dangal Awards ng NCCA.",
    },
    link: { label: "valenzuela.gov.ph/landmarks", url: "https://valenzuela.gov.ph/landmarks/" },
  },
  {
    id: "polo-church",
    name: "San Diego de Alcala Parish (Polo Church)",
    barangay: "Pariancillo Villa",
    barangaySlug: "pariancillo-villa",
    photo: "poloChurch",
    category: { en: "Heritage church", fil: "Makasaysayang simbahan" },
    description: {
      en: "Its bell tower is more than 400 years old. Together with the entrance arch, it is the only remaining structure of the original church built in 1632; the main church was destroyed during the Japanese occupation and later rebuilt.",
      fil: "Mahigit 400 taon na ang kampanaryo nito. Kasama ang arko sa pasukan, ito na lamang ang natitira sa orihinal na simbahang itinayo noong 1632; nasira ang pangunahing simbahan noong panahon ng Hapon at muling itinayo.",
    },
    link: { label: "valenzuela.gov.ph/landmarks", url: "https://valenzuela.gov.ph/landmarks/" },
  },
  {
    id: "arkong-bato",
    name: "Arkong Bato",
    barangay: "Arkong Bato",
    barangaySlug: "arkong-bato",
    photo: "arkongBato",
    category: { en: "Historic arch & park", fil: "Makasaysayang arko at parke" },
    description: {
      en: "A linear park of about 3,500 sqm beside the historic stone arch, recalling Polo's role as a gateway to Northern Luzon during the Spanish period. It also honors Capt. Delfin Velilla.",
      fil: "Isang linear park na humigit-kumulang 3,500 sqm sa tabi ng makasaysayang arkong bato, paalala sa papel ng Polo bilang daanan patungong Hilagang Luzon noong panahon ng Kastila. Pinararangalan din nito si Kapt. Delfin Velilla.",
    },
    link: { label: "valenzuela.gov.ph/landmarks", url: "https://valenzuela.gov.ph/landmarks/" },
  },
  {
    id: "museo-valenzuela",
    name: "Museo ng Valenzuela",
    barangay: "Marulas",
    barangaySlug: "marulas",
    photo: "museoValenzuela",
    category: { en: "Museum", fil: "Museo" },
    description: {
      en: "One of the city's main historical and cultural landmarks, housing artifacts and memorabilia that trace Valenzuela's history. It is also a venue for cultural events, seminars and conventions.",
      fil: "Isa sa mga pangunahing makasaysayan at kultural na palatandaan ng lungsod, tahanan ng mga artifact at memorabilia na sumasalaysay sa kasaysayan ng Valenzuela. Ginagamit din ito para sa mga kultural na aktibidad, seminar at kombensiyon.",
    },
    link: { label: "valenzuela.gov.ph/landmarks", url: "https://valenzuela.gov.ph/landmarks/" },
  },
  {
    id: "pio-valenzuela-museum",
    name: "Museo ni Dr. Pio Valenzuela",
    barangay: "Pariancillo Villa",
    barangaySlug: "pariancillo-villa",
    photo: "pioValenzuelaMuseum",
    category: { en: "Museum", fil: "Museo" },
    description: {
      en: "Built where Dr. Pio Valenzuela's residence once stood, the museum retells the life of the hero the city is named after, reimagined from the recollections of his grandson, Arch. Arturo Valenzuela.",
      fil: "Itinayo sa dating kinatatayuan ng tahanan ni Dr. Pio Valenzuela, isinasalaysay ng museo ang buhay ng bayaning pinagmulan ng pangalan ng lungsod, batay sa alaala ng kanyang apo na si Arch. Arturo Valenzuela.",
    },
    link: { label: "valenzuela.gov.ph/dr-pio-valenzuela", url: "https://valenzuela.gov.ph/dr-pio-valenzuela/" },
  },
  {
    id: "fatima-shrine",
    name: "National Shrine of Our Lady of Fatima",
    barangay: "Marulas",
    barangaySlug: "marulas",
    photo: "fatimaShrine",
    category: { en: "Pilgrimage site", fil: "Pook-dalanginan" },
    description: {
      en: "The first National Shrine in the Diocese of Malolos and a center of Fatima devotion in the Philippines. The City Council declared Our Lady of Fatima the Patroness of Valenzuela on February 28, 2011.",
      fil: "Ang unang National Shrine sa Diyosesis ng Malolos at sentro ng debosyon sa Fatima sa Pilipinas. Idineklara ng Sangguniang Panlungsod ang Mahal na Birhen ng Fatima bilang Patrona ng Valenzuela noong Pebrero 28, 2011.",
    },
    link: { label: "valenzuela.gov.ph/experience-valenzuela", url: "https://valenzuela.gov.ph/experience-valenzuela/" },
  },
  {
    id: "astrodome",
    name: "Valenzuela City Astrodome",
    barangay: "Dalandanan",
    barangaySlug: "dalandanan",
    photo: "astrodome",
    category: { en: "Sports & events", fil: "Palakasan at kaganapan" },
    description: {
      en: "A multipurpose indoor stadium in Dalandanan that hosts sporting events, concerts and exhibitions.",
      fil: "Isang multipurpose na indoor stadium sa Dalandanan para sa mga palaro, konsiyerto at eksibisyon.",
    },
  },
  {
    id: "city-hall",
    name: "Valenzuela City Hall",
    barangay: "Karuhatan",
    barangaySlug: "karuhatan",
    photo: "cityHall",
    category: { en: "Government", fil: "Pamahalaan" },
    description: {
      en: "Seat of the City Government of Valenzuela on MacArthur Highway, Karuhatan, next to the People's Park and the Valenzuela City Social Hall.",
      fil: "Luklukan ng Pamahalaang Lungsod ng Valenzuela sa MacArthur Highway, Karuhatan, katabi ng People's Park at ng Valenzuela City Social Hall.",
    },
    link: { label: "valenzuela.gov.ph", url: "https://valenzuela.gov.ph/" },
  },
  {
    id: "plv",
    name: "Pamantasan ng Lungsod ng Valenzuela (PLV)",
    barangay: "Maysan",
    barangaySlug: "maysan",
    photo: "plv",
    category: { en: "City university", fil: "Pamantasan ng lungsod" },
    description: {
      en: "The city's local university. Its Maysan campus is the reference point used by the Dr. Pio Valenzuela Scholarship Program.",
      fil: "Ang lokal na pamantasan ng lungsod. Ang Maysan campus nito ang ginagamit na palatandaan ng Dr. Pio Valenzuela Scholarship Program.",
    },
    link: { label: "plv.edu.ph", url: "https://plv.edu.ph/" },
  },
  {
    id: "valace",
    name: "ValACE",
    barangay: "Valenzuela City",
    barangaySlug: "",
    category: { en: "Library & learning hub", fil: "Aklatan at sentro ng pagkatuto" },
    description: {
      en: "In its own words: \u201cmore than a library, a premier hub for innovation and lifelong learning in Valenzuela City.\u201d",
      fil: "Sa sarili nitong paglalarawan: \u201chigit pa sa isang aklatan — isang pangunahing sentro ng inobasyon at panghabambuhay na pagkatuto sa Valenzuela City.\u201d",
    },
    link: { label: "valace.valenzuela.gov.ph", url: "https://valace.valenzuela.gov.ph/" },
  },
];

export const landmarkPhoto = (l: Landmark) => (l.photo ? PHOTOS[l.photo] : undefined);
