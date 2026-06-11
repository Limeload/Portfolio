import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Nav } from "@/components/Nav";
import { JsonLd } from "@/components/JsonLd";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Manikonda Shraddha Rao — Full-Stack AI/ML Engineer",
  description:
    "Full-stack AI/ML engineer building end-to-end intelligent systems — ML pipelines, LLM integrations (GPT-4o, Gemini, Llama), and production web apps with FastAPI, Next.js, Docker.",
  keywords: [
    "AI/ML Engineer",
    "Full-Stack Engineer",
    "LLM",
    "GPT-4o",
    "FastAPI",
    "Next.js",
    "Machine Learning",
    "Python",
    "TypeScript",
    "Chicago",
  ],
  authors: [{ name: "Manikonda Shraddha Rao" }],
  creator: "Manikonda Shraddha Rao",
  metadataBase: new URL("https://manikonda-shraddha-rao.vercel.app"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://manikonda-shraddha-rao.vercel.app",
    title: "Manikonda Shraddha Rao — Full-Stack AI/ML Engineer",
    description:
      "Building end-to-end intelligent systems — from ML pipelines and LLM integrations to production web apps.",
    siteName: "Shraddha Rao Portfolio",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Shraddha Rao Portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Manikonda Shraddha Rao — Full-Stack AI/ML Engineer",
    description: "Building end-to-end intelligent systems — from ML pipelines to production web apps.",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}>
        <ThemeProvider>
          <JsonLd />
          <Nav />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
