import { Landing } from "@/components/landing/Landing";
import { SiteHeader } from "@/components/landing/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <Landing />
      <SiteFooter />
    </>
  );
}
