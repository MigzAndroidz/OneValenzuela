import {
  BookOpen,
  Briefcase,
  Building2,
  Camera,
  FileText,
  GraduationCap,
  HeartPulse,
  Landmark,
  Library,
  Map,
  Phone,
  type LucideIcon,
} from "lucide-react";
import type { ServiceCategoryId } from "@/data/services";
import type { TaskIcon } from "@/data/tasks";

export const TASK_ICONS: Record<TaskIcon, LucideIcon> = {
  building: Building2,
  file: FileText,
  book: BookOpen,
  heart: HeartPulse,
  briefcase: Briefcase,
  graduation: GraduationCap,
  library: Library,
  map: Map,
  camera: Camera,
  phone: Phone,
  landmark: Landmark,
};

export const CATEGORY_ICONS: Record<ServiceCategoryId, LucideIcon> = {
  business: Building2,
  civil: FileText,
  students: GraduationCap,
  health: HeartPulse,
};

export const TONES = {
  blue: "bg-blue-50 text-vz-blue ring-blue-100",
  red: "bg-red-50 text-red-600 ring-red-100",
  teal: "bg-teal-50 text-teal-700 ring-teal-100",
  pink: "bg-pink-50 text-pink-700 ring-pink-100",
} as const;
