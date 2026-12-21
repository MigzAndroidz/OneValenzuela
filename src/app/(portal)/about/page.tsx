import type { Metadata } from "next";
import { About } from "@/components/about/About";
import { PageHeader } from "@/components/shell/PageHeader";

export const metadata: Metadata = { title: "About & Credits" };

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader title="aboutTitle" />
      <About />
    </div>
  );
}
