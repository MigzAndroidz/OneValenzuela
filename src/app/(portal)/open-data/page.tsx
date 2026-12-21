import type { Metadata } from "next";
import { OpenData } from "@/components/openData/OpenData";
import { PageHeader } from "@/components/shell/PageHeader";

export const metadata: Metadata = { title: "Open Data & Sources" };

export default function OpenDataPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader title="openDataTitle" sub="openDataSub" />
      <OpenData />
    </div>
  );
}
