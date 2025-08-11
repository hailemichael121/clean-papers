import type { Metadata } from "next";
import { Inter, Noto_Sans_Ethiopic } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers"; // Import the new Providers component

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const notoSansEthiopic = Noto_Sans_Ethiopic({
  subsets: ["ethiopic"],
  variable: "--font-ethiopic",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});
export const metadata = {
  // Primary SEO Information
  title: {
    default: "Clean Papers | Premium Paper & Printing Supplies in Ethiopia",
    template: "%s | Clean Papers",
  },
  description:
    "Clean Papers (ንፁህ) is Ethiopia's premier supplier of high-quality paper, printing machinery, and consumables. We serve printing enterprises, local businesses, and organizations in Addis Ababa and Hawassa with reliable products and exceptional service.",
  keywords: [
    "Clean Papers",
    "ንፁህ papers",
    "paper supplier Addis Ababa",
    "printing paper Ethiopia",
    "printing supplies",
    "printing machines Ethiopia",
    "office paper",
    "paper Hawassa",
    "Yihun Shekuri",
    "Ethiopian printing industry",
  ],
  authors: [{ name: "Yihun Shekuri", url: "https://cleanpapers.netlify.app/" }],

  // Social Media & Open Graph (for sharing on platforms like Facebook)
  openGraph: {
    title: "Clean Papers | Your Partner for Printing & Paper Excellence",
    description:
      "Discover a wide range of paper products, printing equipment, and professional services tailored for the Ethiopian market. Quality and reliability you can trust.",
    url: "https://cleanpapers.netlify.app/",
    siteName: "Clean Papers",
    images: [
      {
        url: "https://cleanpapers.netlify.app/og-image.png",
        width: 1200,
        height: 630,
        alt: "Clean Papers logo and products",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  // Twitter Cards (for sharing on Twitter)
  twitter: {
    card: "summary_large_image",
    title: "Clean Papers | Premium Paper & Printing Supplies",
    description:
      "Your go-to source for paper, printing machinery, and consumables in Addis Ababa, Ethiopia.",
    creator: "@yihunshekuri", // If applicable
    images: ["https://cleanpapers.netlify.app/twitter-image.png"],
  },

  // Favicons and Icons
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },

  // Instructions for Search Engine Crawlers
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${notoSansEthiopic.variable} font-sans antialiased`}
      >
        <Providers>
          <main className="flex-1">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
