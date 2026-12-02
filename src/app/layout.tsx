import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Anton } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { JsonLd } from "@/components/JsonLd";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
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
  title: "Shraddha Rao — Product Designer",
  description:
    "Product designer based in Chicago. I research, prototype, and ship UX for complex systems — civic, enterprise, and health.",
  keywords: [
    "Product Designer", "UX Designer", "UI Designer", "Figma", "Prototyping",
    "Interaction Design", "Accessibility", "Design Systems", "UX Research",
    "UX Writing", "Chicago",
  ],
  authors: [{ name: "Shraddha Rao" }],
  creator: "Shraddha Rao",
  metadataBase: new URL("https://manikonda-shraddha-rao.vercel.app"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://manikonda-shraddha-rao.vercel.app",
    title: "Shraddha Rao — Product Designer",
    description: "Product designer based in Chicago. I design for people navigating complex systems.",
    siteName: "Shraddha Rao",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Shraddha Rao Portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shraddha Rao — Product Designer",
    description: "Product designer based in Chicago.",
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
