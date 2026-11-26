import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Anton } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { JsonLd } from "@/components/JsonLd";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  weight: ["400", "500"],
});

const anton = Anton({
  subsets: ["latin"],
  variable: "--font-anton",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Manikonda Shraddha Rao — Product Designer & UX/UI Designer",
  description:
    "Product designer and UX/UI designer specializing in AI product design, interaction design, accessibility, and design systems — based in Chicago, IL.",
  keywords: [
    "Product Designer", "UX Designer", "UI Designer", "Figma", "Prototyping",
    "Interaction Design", "Accessibility", "Design Systems", "AI Product Design",
    "UX Research", "UX Writing", "Chicago",
  ],
  authors: [{ name: "Manikonda Shraddha Rao" }],
  creator: "Manikonda Shraddha Rao",
  metadataBase: new URL("https://manikonda-shraddha-rao.vercel.app"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://manikonda-shraddha-rao.vercel.app",
    title: "Manikonda Shraddha Rao — Product Designer & UX/UI Designer",
    description: "Designing for complex domains — AI products, civic systems, accessibility, and enterprise UX — from research to shipped interfaces.",
    siteName: "Shraddha Rao Portfolio",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Shraddha Rao Portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Manikonda Shraddha Rao — Product Designer & UX/UI Designer",
    description: "Designing for complex domains — AI products, civic systems, accessibility, and enterprise UX.",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${jetbrainsMono.variable} ${anton.variable} antialiased`}>
        <JsonLd />
        <Nav />
        {children}
      </body>
    </html>
  );
}
