import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-display-loaded",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body-loaded",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tanmay Kulkarni | Business Analytics & GTM Strategy",
  description:
    "MS Business Analytics '25, Northeastern University. I turn messy datasets and complex user behaviors into clear, revenue-generating strategies.",
  keywords: [
    "Business Analytics",
    "GTM Strategy",
    "Data Analytics",
    "SQL",
    "Python",
    "dbt",
    "Snowflake",
    "Salesforce",
    "HubSpot",
    "LLM",
    "RAG",
    "Northeastern University",
  ],
  authors: [{ name: "Tanmay Kulkarni" }],
  creator: "Tanmay Kulkarni",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://tanmaykulk.com",
    title: "Tanmay Kulkarni | Business Analytics & GTM Strategy",
    description:
      "MS Business Analytics '25, Northeastern. I turn messy datasets and complex user behaviors into clear, revenue-generating strategies.",
    siteName: "Tanmay Kulkarni",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tanmay Kulkarni | Business Analytics & GTM Strategy",
    description:
      "MS Business Analytics '25, Northeastern. Data → Revenue. Clarity over complexity, always.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
