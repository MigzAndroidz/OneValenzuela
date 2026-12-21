import type { Metadata } from "next";
import { DiscoverGallery } from "@/components/discover/DiscoverGallery";
import { PageHeader } from "@/components/shell/PageHeader";

export const metadata: Metadata = { title: "Discover Valenzuela" };

export default function DiscoverPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader title="discoverTitle" sub="discoverSub" />
      <DiscoverGallery />
    </div>
  );
}
