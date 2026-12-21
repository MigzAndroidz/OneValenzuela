import type { Metadata } from "next";
import { ServiceDirectory } from "@/components/services/ServiceDirectory";
import { PageHeader } from "@/components/shell/PageHeader";

export const metadata: Metadata = { title: "City Services" };

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader title="servicesTitle" sub="servicesSub" />
      <ServiceDirectory />
    </div>
  );
}
