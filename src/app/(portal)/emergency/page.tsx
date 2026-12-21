import type { Metadata } from "next";
import { EmergencyDirectory } from "@/components/emergency/EmergencyDirectory";
import { PageHeader } from "@/components/shell/PageHeader";

export const metadata: Metadata = { title: "Emergency & Safety" };

export default function EmergencyPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader title="emergencyTitle" sub="emergencySub" />
      <EmergencyDirectory />
    </div>
  );
}
