import type { Metadata } from "next";
import { BarangayDirectory } from "@/components/barangays/BarangayDirectory";
import { PageHeader } from "@/components/shell/PageHeader";

export const metadata: Metadata = { title: "33 Barangays Directory" };

export default function BarangaysPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader title="barangaysTitle" sub="barangaysSub" />
      <BarangayDirectory />
    </div>
  );
}
