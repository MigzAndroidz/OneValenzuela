import type { Localized } from "@/lib/i18n/types";

export type AudienceId = "residents" | "business" | "students" | "visitors";

export type TaskIcon = "building" | "file" | "book" | "heart" | "briefcase" | "graduation" | "library" | "map" | "camera" | "phone" | "landmark";

export type QuickTask = {
  title: Localized;
  subtitle: Localized;
  href: string;
  icon: TaskIcon;
  tone: "blue" | "red" | "teal" | "pink";
};

export const AUDIENCES: { id: AudienceId; label: Localized; badge: Localized }[] = [
  { id: "residents", label: { en: "Residents", fil: "Residente" }, badge: { en: "For Residents", fil: "Para sa Residente" } },
  { id: "business", label: { en: "Business", fil: "Negosyo" }, badge: { en: "For Business", fil: "Para sa Negosyo" } },
  { id: "students", label: { en: "Students & PLV", fil: "Estudyante at PLV" }, badge: { en: "For Students", fil: "Para sa Estudyante" } },
  { id: "visitors", label: { en: "Visitors", fil: "Bisita" }, badge: { en: "For Visitors", fil: "Para sa Bisita" } },
];

export const QUICK_TASKS: Record<AudienceId, QuickTask[]> = {
  residents: [
    {
      title: { en: "Business Permit Guide", fil: "Gabay sa Business Permit" },
      subtitle: { en: "Requirements and steps", fil: "Mga requirement at hakbang" },
      href: "/services#business-permit",
      icon: "building",
      tone: "blue",
    },
    {
      title: { en: "Barangay Clearance", fil: "Barangay Clearance" },
      subtitle: { en: "What to bring to your barangay", fil: "Ano ang dadalhin sa barangay" },
      href: "/services#barangay-clearance",
      icon: "file",
      tone: "red",
    },
    {
      title: { en: "PLV & ValACE Library", fil: "PLV at ValACE Library" },
      subtitle: { en: "Scholarships and study resources", fil: "Scholarship at mapagkukunan sa pag-aaral" },
      href: "/services#valace",
      icon: "book",
      tone: "teal",
    },
    {
      title: { en: "City Health & Social Services", fil: "Kalusugan at Serbisyong Panlipunan" },
      subtitle: { en: "Health centers and assistance", fil: "Health center at tulong" },
      href: "/services#cswdo",
      icon: "heart",
      tone: "pink",
    },
  ],
  business: [
    {
      title: { en: "3S+ Paspas Permit", fil: "3S+ Paspas Permit" },
      subtitle: { en: "Receiving → Payment → Releasing", fil: "Receiving → Payment → Releasing" },
      href: "/services#business-permit",
      icon: "building",
      tone: "blue",
    },
    {
      title: { en: "Invest in Valenzuela", fil: "Mamuhunan sa Valenzuela" },
      subtitle: { en: "Official investor guide & directory", fil: "Opisyal na gabay at direktoryo" },
      href: "/services#invest",
      icon: "briefcase",
      tone: "teal",
    },
    {
      title: { en: "Online Services & Charter", fil: "Online Services at Charter" },
      subtitle: { en: "Forms, steps and processing times", fil: "Form, hakbang at tagal ng proseso" },
      href: "/services#online-services",
      icon: "file",
      tone: "red",
    },
    {
      title: { en: "3S Centers", fil: "3S Centers" },
      subtitle: { en: "Mini city halls near you", fil: "Mini city hall malapit sa iyo" },
      href: "/services#3s-centers",
      icon: "landmark",
      tone: "pink",
    },
  ],
  students: [
    {
      title: { en: "Dr. Pio Valenzuela Scholarship", fil: "Dr. Pio Valenzuela Scholarship" },
      subtitle: { en: "Requirements and how to apply", fil: "Mga requirement at paano mag-apply" },
      href: "/services#dr-pio-scholarship",
      icon: "graduation",
      tone: "blue",
    },
    {
      title: { en: "PLV Admissions", fil: "PLV Admission" },
      subtitle: { en: "Pamantasan ng Lungsod ng Valenzuela", fil: "Pamantasan ng Lungsod ng Valenzuela" },
      href: "/services#plv",
      icon: "landmark",
      tone: "red",
    },
    {
      title: { en: "ValACE Library", fil: "ValACE Library" },
      subtitle: { en: "Innovation & lifelong learning hub", fil: "Sentro ng inobasyon at pagkatuto" },
      href: "/services#valace",
      icon: "library",
      tone: "teal",
    },
    {
      title: { en: "Barangay Certificates", fil: "Sertipiko mula sa Barangay" },
      subtitle: { en: "Residency & indigency for scholarships", fil: "Residency at indigency para sa scholarship" },
      href: "/services#barangay-clearance",
      icon: "file",
      tone: "pink",
    },
  ],
  visitors: [
    {
      title: { en: "Discover Landmarks", fil: "Tuklasin ang mga Palatandaan" },
      subtitle: { en: "People's Park, Polo Church & more", fil: "People's Park, Simbahan ng Polo at iba pa" },
      href: "/discover",
      icon: "camera",
      tone: "blue",
    },
    {
      title: { en: "Museums of Valenzuela", fil: "Mga Museo ng Valenzuela" },
      subtitle: { en: "Museo ng Valenzuela & Dr. Pio Valenzuela", fil: "Museo ng Valenzuela at Dr. Pio Valenzuela" },
      href: "/discover#museo-valenzuela",
      icon: "landmark",
      tone: "teal",
    },
    {
      title: { en: "Find a Barangay", fil: "Hanapin ang Barangay" },
      subtitle: { en: "All 33 barangays by district", fil: "Lahat ng 33 barangay ayon sa distrito" },
      href: "/barangays",
      icon: "map",
      tone: "pink",
    },
    {
      title: { en: "Emergency Hotlines", fil: "Mga Emergency Hotline" },
      subtitle: { en: "ALERT 8352-5000, police, fire, hospital", fil: "ALERT 8352-5000, pulis, bumbero, ospital" },
      href: "/emergency",
      icon: "phone",
      tone: "red",
    },
  ],
};
