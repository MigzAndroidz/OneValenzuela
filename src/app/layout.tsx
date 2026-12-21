import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { SearchProvider } from "@/components/search/SearchProvider";
import { LanguageProvider } from "@/lib/i18n/LanguageProvider";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000",
  ),
  title: {
    default: "One Valenzuela — Independent Citizen-Led Portal",
    template: "%s · One Valenzuela",
  },
  description:
    "Find any Valenzuela City service, barangay, or hotline in seconds. An independent, citizen-led community portal — not an official City Government of Valenzuela website.",
  openGraph: {
    title: "One Valenzuela",
    description: "City services, 33 barangays and verified hotlines for Valenzuela City.",
    images: [{ url: "/images/landmarks/peoples-park.jpg", width: 1600, height: 1205, alt: "Valenzuela People's Park" }],
    locale: "en_PH",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable} h-full`}>
      <body className="min-h-full bg-white text-slate-900">
        <LanguageProvider>
          <SearchProvider>{children}</SearchProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
