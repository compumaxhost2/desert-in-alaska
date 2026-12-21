import type { Metadata, Viewport } from "next";

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  title: "Commercial HVAC, Fire Suppression & Gas Piping FAQs",
  description:
    "Frequently asked questions about commercial HVAC, fire suppression, kitchen exhaust, and gas piping services in Detroit and Metro Detroit.",
  alternates: {
    canonical: "/faqs",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function FaqsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
