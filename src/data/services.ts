import type { Localized } from "@/lib/i18n/types";

export type ServiceCategoryId = "business" | "civil" | "students" | "health";

export type ServiceCategory = {
  id: ServiceCategoryId;
  title: Localized;
  blurb: Localized;
  accent: "blue" | "red" | "teal" | "pink";
};

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "business",
    title: { en: "Business & Permits", fil: "Negosyo at Permit" },
    blurb: { en: "Renewals, clearances & step-by-step checklists", fil: "Renewal, clearance at sunud-sunod na checklist" },
    accent: "blue",
  },
  {
    id: "civil",
    title: { en: "Barangay & Civil Docs", fil: "Barangay at Civil Docs" },
    blurb: { en: "Clearances, certificates & local hall contacts", fil: "Clearance, sertipiko at kontak ng barangay hall" },
    accent: "red",
  },
  {
    id: "students",
    title: { en: "Students, PLV & ValACE", fil: "Estudyante, PLV at ValACE" },
    blurb: { en: "Scholarships, library access & campus guides", fil: "Scholarship, aklatan at gabay sa kampus" },
    accent: "teal",
  },
  {
    id: "health",
    title: { en: "Health & Social Services", fil: "Kalusugan at Serbisyong Panlipunan" },
    blurb: { en: "Hospitals, health centers & social welfare", fil: "Ospital, health center at social welfare" },
    accent: "pink",
  },
];

export type ServiceLink = { label: string; url: string };

export type ServiceGuide = {
  id: string;
  category: ServiceCategoryId;
  title: Localized;
  summary: Localized;
  steps: Localized[];
  checklist?: { title: Localized; items: Localized[] };
  contact?: Localized;
  links: ServiceLink[];
  keywords: string[];
};

const CHARTER: ServiceLink = { label: "Citizen's Charter (valenzuela.gov.ph)", url: "https://valenzuela.gov.ph/citizens-charter/" };
const ONLINE: ServiceLink = {
  label: "Valenzuela Online Services",
  url: "https://online.valenzuela.gov.ph/Valenzuela/OnlineServices/login-menu",
};

export const SERVICE_GUIDES: ServiceGuide[] = [
  {
    id: "business-permit",
    category: "business",
    title: { en: "Business Permit (3S+ Paspas Permit)", fil: "Business Permit (3S+ Paspas Permit)" },
    summary: {
      en: "Valenzuela streamlined business permits into three steps: Receiving, Assessment & Payment, and Releasing. Every business entity operating in the city needs one.",
      fil: "Pinasimple ng Valenzuela ang business permit sa tatlong hakbang: Receiving, Assessment at Payment, at Releasing. Kailangan ito ng lahat ng negosyong nag-o-operate sa lungsod.",
    },
    steps: [
      {
        en: "Get the application form from the city website or the Business Permit and Licensing Office (BPLO) at Bulwagang Geronimo Angeles (Finance Center Building), New Valenzuela City Government Complex.",
        fil: "Kumuha ng application form sa website ng lungsod o sa Business Permit and Licensing Office (BPLO) sa Bulwagang Geronimo Angeles (Finance Center Building), New Valenzuela City Government Complex.",
      },
      {
        en: "Fill out the form and prepare the requirements listed on it.",
        fil: "Sagutan ang form at ihanda ang mga requirement na nakalista rito.",
      },
      { en: "Receiving — submit your form and documents.", fil: "Receiving — isumite ang form at mga dokumento." },
      { en: "Assessment & Payment — settle the assessed fees.", fil: "Assessment at Payment — bayaran ang na-assess na halaga." },
      { en: "Releasing — claim your business permit.", fil: "Releasing — kunin ang iyong business permit." },
    ],
    checklist: {
      title: { en: "Before you go", fil: "Bago pumunta" },
      items: [
        { en: "Accomplished business permit application form", fil: "Nasagutang application form para sa business permit" },
        { en: "The requirements printed on the form for your business type", fil: "Mga requirement na nakasulat sa form para sa uri ng iyong negosyo" },
        { en: "Check the Citizen's Charter for the current list and fees", fil: "Tingnan ang Citizen's Charter para sa kasalukuyang listahan at bayarin" },
      ],
    },
    contact: { en: "BPLO · City Hall trunkline 8352-1000", fil: "BPLO · City Hall trunkline 8352-1000" },
    links: [
      { label: "3S+ Online Services – Paspas Permit", url: "https://valenzuela.gov.ph/3s-online-services-paspas-permit/" },
      ONLINE,
      CHARTER,
    ],
    keywords: ["business", "permit", "license", "mayor's permit", "bplo", "renewal", "negosyo", "paspas"],
  },
  {
    id: "invest",
    category: "business",
    title: { en: "Investing in Valenzuela", fil: "Pamumuhunan sa Valenzuela" },
    summary: {
      en: "The city's official investor guide and the searchable Valenzuela Business Directory.",
      fil: "Opisyal na gabay para sa mamumuhunan at ang mahahanap na Valenzuela Business Directory.",
    },
    steps: [
      { en: "Read the official \u201cHow to Invest in Valenzuela?\u201d guide.", fil: "Basahin ang opisyal na gabay na \u201cHow to Invest in Valenzuela?\u201d." },
      { en: "Browse registered businesses in the Business Directory.", fil: "Tingnan ang mga rehistradong negosyo sa Business Directory." },
      { en: "Apply for your permit through the 3S+ process.", fil: "Mag-apply ng permit sa pamamagitan ng 3S+ na proseso." },
    ],
    links: [
      { label: "How to Invest in Valenzuela?", url: "https://valenzuela.gov.ph/how-to-invest-in-valenzuela-2/" },
      { label: "Valenzuela Business Directory", url: "https://bd.valenzuela.gov.ph/" },
    ],
    keywords: ["invest", "investment", "directory", "business directory", "pamumuhunan"],
  },
  {
    id: "barangay-clearance",
    category: "civil",
    title: { en: "Barangay Clearance & Certificates", fil: "Barangay Clearance at Sertipiko" },
    summary: {
      en: "Barangay clearances and certificates of residency are issued by your own barangay hall. Requirements and fees are set by each barangay.",
      fil: "Ang barangay clearance at certificate of residency ay ibinibigay ng sarili mong barangay hall. Ang requirement at bayad ay itinatakda ng bawat barangay.",
    },
    steps: [
      { en: "Find your barangay in the 33 Barangays directory.", fil: "Hanapin ang iyong barangay sa direktoryo ng 33 Barangay." },
      { en: "Visit your barangay hall and state the purpose of the clearance.", fil: "Pumunta sa barangay hall at sabihin ang layunin ng clearance." },
      { en: "Present the documents the barangay asks for and pay any fee.", fil: "Ipakita ang mga dokumentong hinihingi ng barangay at bayaran ang anumang singil." },
      { en: "Claim your clearance or certificate.", fil: "Kunin ang iyong clearance o sertipiko." },
    ],
    checklist: {
      title: { en: "Commonly asked to bring", fil: "Karaniwang pinadadala" },
      items: [
        { en: "A valid government-issued ID", fil: "Valid na ID na inisyu ng gobyerno" },
        { en: "Proof that you live in the barangay", fil: "Patunay na nakatira ka sa barangay" },
        { en: "Confirm the exact list with your barangay hall", fil: "Kumpirmahin ang eksaktong listahan sa iyong barangay hall" },
      ],
    },
    links: [{ label: "Barangays (valenzuela.gov.ph)", url: "https://valenzuela.gov.ph/barangays/" }],
    keywords: ["barangay clearance", "clearance", "certificate", "residency", "indigency", "sertipiko"],
  },
  {
    id: "3s-centers",
    category: "civil",
    title: { en: "3S Centers (mini city halls)", fil: "3S Centers (mini city hall)" },
    summary: {
      en: "Community hubs across barangays that bring city services closer to residents — from birth certificates to business permits — and serve as relief hubs during calamities.",
      fil: "Mga community hub sa iba't ibang barangay na naglalapit ng serbisyo ng lungsod — mula birth certificate hanggang business permit — at nagsisilbing relief hub tuwing may sakuna.",
    },
    steps: [
      { en: "Check the official 3S Centers page for the center nearest you.", fil: "Tingnan ang opisyal na pahina ng 3S Centers para sa pinakamalapit na center." },
      { en: "Bring the documents required for your transaction.", fil: "Dalhin ang mga dokumentong kailangan sa iyong transaksiyon." },
    ],
    links: [{ label: "3S Centers (valenzuela.gov.ph)", url: "https://valenzuela.gov.ph/3s-centers/" }, CHARTER],
    keywords: ["3s", "3s center", "mini city hall", "birth certificate", "civil registry", "documents"],
  },
  {
    id: "online-services",
    category: "civil",
    title: { en: "Online Services & Citizen's Charter", fil: "Online Services at Citizen's Charter" },
    summary: {
      en: "The city's online services portal plus the Citizen's Charter, which lists the standard steps for every city government transaction.",
      fil: "Ang online services portal ng lungsod at ang Citizen's Charter, na naglilista ng karaniwang hakbang sa bawat transaksiyon sa pamahalaang lungsod.",
    },
    steps: [
      { en: "Open Valenzuela Online Services and choose your transaction.", fil: "Buksan ang Valenzuela Online Services at piliin ang iyong transaksiyon." },
      { en: "Download the Citizen's Charter to see requirements and processing times.", fil: "I-download ang Citizen's Charter para makita ang mga requirement at tagal ng proseso." },
    ],
    links: [ONLINE, CHARTER, { label: "Downloadables (valenzuela.gov.ph)", url: "https://valenzuela.gov.ph/downloadables/" }],
    keywords: ["online", "charter", "forms", "downloadables", "e-services"],
  },
  {
    id: "dr-pio-scholarship",
    category: "students",
    title: { en: "Dr. Pio Valenzuela Scholarship", fil: "Dr. Pio Valenzuela Scholarship" },
    summary: {
      en: "The city's scholarship program for incoming college students. Applications are sent by email; check the official page for the current application period.",
      fil: "Programang scholarship ng lungsod para sa papasok na estudyante sa kolehiyo. Ipinapadala ang aplikasyon sa email; tingnan ang opisyal na pahina para sa kasalukuyang panahon ng aplikasyon.",
    },
    steps: [
      { en: "Download the application form from valenzuela.gov.ph.", fil: "I-download ang application form mula sa valenzuela.gov.ph." },
      { en: "Prepare the requirements listed on the official page.", fil: "Ihanda ang mga requirement na nakalista sa opisyal na pahina." },
      {
        en: "Scan everything as PDF, follow the file-name format, and send one email to the address on the official page.",
        fil: "I-scan lahat bilang PDF, sundin ang format ng pangalan ng file, at magpadala ng isang email sa address na nasa opisyal na pahina.",
      },
      { en: "Qualified applicants are emailed an interview schedule.", fil: "Ang mga kwalipikadong aplikante ay padadalhan ng iskedyul ng interview sa email." },
    ],
    checklist: {
      title: { en: "Key requirements (per official page)", fil: "Pangunahing requirement (ayon sa opisyal na pahina)" },
      items: [
        { en: "Certified true copies of Grade 11 and Grade 12 report cards", fil: "Certified true copy ng report card sa Grade 11 at Grade 12" },
        { en: "Certificates of residency and indigency of both parents", fil: "Certificate of residency at indigency ng parehong magulang" },
        { en: "Parents' income documents (ITR, payslip, or non-filing proof)", fil: "Dokumento ng kita ng magulang (ITR, payslip, o patunay ng non-filing)" },
        { en: "PSA birth certificate and good moral certificate", fil: "PSA birth certificate at good moral certificate" },
        { en: "School ID and voter's certificates", fil: "School ID at voter's certificate" },
      ],
    },
    links: [
      { label: "Dr. Pio Valenzuela Scholarship", url: "https://valenzuela.gov.ph/drpioscholarship" },
      { label: "Application form (PDF)", url: "https://valenzuela.gov.ph/files/pdfs/scholarship_form.pdf" },
    ],
    keywords: ["scholarship", "dr pio", "college", "iskolar", "student", "plv"],
  },
  {
    id: "plv",
    category: "students",
    title: { en: "Pamantasan ng Lungsod ng Valenzuela (PLV)", fil: "Pamantasan ng Lungsod ng Valenzuela (PLV)" },
    summary: {
      en: "The city university. Admissions, programs and announcements are published on its official website.",
      fil: "Ang pamantasan ng lungsod. Nasa opisyal nitong website ang admission, mga programa at anunsiyo.",
    },
    steps: [
      { en: "Visit plv.edu.ph for admissions and announcements.", fil: "Bisitahin ang plv.edu.ph para sa admission at anunsiyo." },
      { en: "Pair it with the Dr. Pio Valenzuela Scholarship if you qualify.", fil: "Isabay ang Dr. Pio Valenzuela Scholarship kung kwalipikado ka." },
    ],
    links: [{ label: "plv.edu.ph", url: "https://plv.edu.ph/" }],
    keywords: ["plv", "pamantasan", "university", "college", "admission", "maysan"],
  },
  {
    id: "valace",
    category: "students",
    title: { en: "ValACE Library & Learning Hub", fil: "ValACE Aklatan at Learning Hub" },
    summary: {
      en: "\u201cMore than a library, a premier hub for innovation and lifelong learning in Valenzuela City.\u201d",
      fil: "\u201cHigit pa sa isang aklatan — isang pangunahing sentro ng inobasyon at panghabambuhay na pagkatuto sa Valenzuela City.\u201d",
    },
    steps: [
      { en: "Open valace.valenzuela.gov.ph for services, hours and programs.", fil: "Buksan ang valace.valenzuela.gov.ph para sa serbisyo, oras at programa." },
    ],
    links: [{ label: "valace.valenzuela.gov.ph", url: "https://valace.valenzuela.gov.ph/" }],
    keywords: ["valace", "library", "aklatan", "study", "learning", "books"],
  },
  {
    id: "hospitals",
    category: "health",
    title: { en: "City Hospitals", fil: "Mga Ospital ng Lungsod" },
    summary: {
      en: "Valenzuela City Emergency Hospital (8352-6000) and Valenzuela Medical Center (8294-6711), as listed on valenzuela.gov.ph.",
      fil: "Valenzuela City Emergency Hospital (8352-6000) at Valenzuela Medical Center (8294-6711), ayon sa valenzuela.gov.ph.",
    },
    steps: [
      { en: "For emergencies call the ALERT Center at 8352-5000 first.", fil: "Sa emergency, tumawag muna sa ALERT Center sa 8352-5000." },
      { en: "Call ahead to the hospital when you can.", fil: "Tumawag muna sa ospital kung maaari." },
    ],
    contact: { en: "Emergency Hospital 8352-6000 · VMC 8294-6711", fil: "Emergency Hospital 8352-6000 · VMC 8294-6711" },
    links: [{ label: "Emergency hotlines (valenzuela.gov.ph)", url: "https://valenzuela.gov.ph/emergency-hotlines/" }],
    keywords: ["hospital", "ospital", "emergency hospital", "medical center", "vmc", "health"],
  },
  {
    id: "health-centers",
    category: "health",
    title: { en: "Barangay Health Centers", fil: "Mga Health Center sa Barangay" },
    summary: {
      en: "The city lists 45 public health centers plus lying-in clinics, animal bite clinics and specialty clinics in its official facts & figures.",
      fil: "Naglilista ang lungsod ng 45 pampublikong health center pati lying-in clinic, animal bite clinic at specialty clinic sa opisyal nitong facts & figures.",
    },
    steps: [
      { en: "Ask your barangay hall which health center serves your area.", fil: "Itanong sa barangay hall kung aling health center ang nagsisilbi sa inyong lugar." },
      { en: "Bring a valid ID and any previous medical records.", fil: "Magdala ng valid ID at anumang naunang medical record." },
    ],
    links: [{ label: "Facts & figures (valenzuela.gov.ph/barangays)", url: "https://valenzuela.gov.ph/barangays/" }],
    keywords: ["health center", "clinic", "lying-in", "animal bite", "checkup", "kalusugan"],
  },
  {
    id: "cswdo",
    category: "health",
    title: { en: "Social Welfare (CSWDO)", fil: "Social Welfare (CSWDO)" },
    summary: {
      en: "The City Social Welfare & Development Office is reached through the City Hall trunkline 8352-1000, locals 1103 / 1105 / 1129.",
      fil: "Matatawagan ang City Social Welfare & Development Office sa City Hall trunkline 8352-1000, local 1103 / 1105 / 1129.",
    },
    steps: [
      { en: "Call CSWDO to ask which assistance program fits your need.", fil: "Tawagan ang CSWDO para malaman kung aling programa ang angkop sa iyo." },
      { en: "Prepare the documents CSWDO asks for, then visit City Hall.", fil: "Ihanda ang mga dokumentong hinihingi ng CSWDO, saka pumunta sa City Hall." },
    ],
    contact: { en: "8352-1000 local 1103 / 1105 / 1129", fil: "8352-1000 local 1103 / 1105 / 1129" },
    links: [{ label: "valenzuela.gov.ph", url: "https://valenzuela.gov.ph/" }],
    keywords: ["cswdo", "social welfare", "assistance", "ayuda", "senior", "pwd", "solo parent"],
  },
];

export const guidesFor = (category: ServiceCategoryId) => SERVICE_GUIDES.filter((g) => g.category === category);
