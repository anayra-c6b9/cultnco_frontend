import type { Metadata } from "next";
import { Geist, Geist_Mono, Montserrat } from "next/font/google";
import InlineScript from "./_components/inline-script";
import Intro from "./_components/Intro/intro";
import Footer from "./(home)/_components/Footer/footer";
import Navbar from "./(home)/_components/Navbar/navbar";
import "./globals.css";
import { SITE_URL } from "./site";
import { GoogleTagManager } from "@next/third-parties/google";

// Runs before the page is painted, so nothing flashes. It uses the visitor's
// saved theme (dark until they choose), and starts the intro on a first visit.
const startScript = `(function(){try{var d=document.documentElement;if(localStorage.getItem("theme")==="light")d.dataset.theme="light";if(location.search==="?intro"||!localStorage.getItem("intro-seen")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)d.dataset.intro="play"}catch(e){}})()`;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Headings: the same style of letters as the Cultnco logo.
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Cultnco | Social Media and Brand Marketing Agency",
  description:
    "Cultnco. is a branding and social media marketing agency that turns customers into communities through strategy, content and brand rituals.",
  metadataBase: new URL(SITE_URL),
};

const business = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Cultnco",
  url: SITE_URL,
  logo: `${SITE_URL}/icon.png`,
  sameAs: [
    "https://www.instagram.com/cultnco.in/?utm_source=ig_web_button_share_sheet",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${geistSans.variable} ${geistMono.variable} ${montserrat.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <InlineScript html={startScript} />
      </head>
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }}
        />
        <Intro />
        <Navbar />
        {/* The menu blocks this whole area while it is open */}
        <div id="page-content" className="flex flex-1 flex-col">
          {children}
          <Footer />
        </div>
        <GoogleTagManager gtmId="GTM-MNJ7G7GL" />
      </body>
    </html>
  );
}
