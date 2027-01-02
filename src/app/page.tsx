import type { Metadata } from "next";
import Image from "next/image";

import { AboutExpo } from "@/components/home/AboutExpo";
import { FocusAreas } from "@/components/home/FocusAreas";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeShowcase } from "@/components/home/HomeShowcase";
import { HomeStats } from "@/components/home/HomeStats";
import { OdishaAdvantage } from "@/components/home/OdishaAdvantage";

const SITE_URL = "https://odishaminingexpo.com";

export const metadata: Metadata = {
  title: "Mining Expo India 2027 | Odisha Mining & Infrastructure Expo",

  description:
    "Explore Odisha Mining Expo 2027, 7–10 January in Bhubaneswar. Discover mining machinery, mineral processing, heavy equipment and B2B opportunities. Register now.",

  alternates: {
    canonical: "/", 
  },

  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Mining Expo India 2027 | Odisha Mining & Infrastructure Expo",
    description:
      "Explore Odisha Mining Expo 2027, 7–10 January in Bhubaneswar. Discover mining machinery, mineral processing, heavy equipment and B2B opportunities. Register now.",
    images: [
      {
        url: "/image/5th-Odisha-Logo_White.png",
        alt: "5th Odisha Mining & Infrastructure International Expo 2027",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Mining Expo India 2027 | Odisha Mining & Infrastructure Expo",
    description:
      "Explore Odisha Mining Expo 2027, 7–10 January in Bhubaneswar. Discover mining machinery, mineral processing, heavy equipment and B2B opportunities. Register now.",
    images: ["/image/5th-Odisha-Logo_White.png"],
  },
};

const homepageStructuredData = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE_URL}/#webpage`,

  url: `${SITE_URL}/`,

  name:
    "5th Odisha Mining & Infrastructure International Expo 2027",

  description:
    "India's premier platform for mining, infrastructure, heavy equipment and industrial innovation.",

  inLanguage: "en-IN",

  isPartOf: {
    "@id": `${SITE_URL}/#website`,
  },

  about: {
    "@id": `${SITE_URL}/#event`,
  },

  primaryImageOfPage: {
    "@type": "ImageObject",
    url: `${SITE_URL}/image/5th-Odisha-Logo_White.png`,
  },
};

/* ---------------- Supported By ---------------- */

function SupportedBy() {
  return (
    <section
      aria-labelledby="supported-by-heading"
      className="border-b border-zinc-200 bg-white px-6 py-10 text-center"
    >
      <h2
        id="supported-by-heading"
        className="text-[13px] font-extrabold uppercase tracking-[.18em] text-zinc-950"
      >
        Supported By
      </h2>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-10">
        <a
          href="https://www.ipicolodisha.com/home"
          target="_blank"
          rel="noopener noreferrer"
          className="relative block h-[95px] w-[260px] max-w-full"
        >
          <Image
            src="/logo/ipicol.png"
            alt="IPICOL"
            fill
            sizes="320px"
            className="object-contain transition-opacity duration-300 hover:opacity-75"
          />
        </a>

        <a
          href="https://startupodisha.gov.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="relative block h-[95px] w-[260px] max-w-full"
        >
          <Image
            src="/logo/Startup-Odisha-Logo.png"
            alt="Startup Odisha"
            fill
            sizes="320px"
            className="object-contain transition-opacity duration-300 hover:opacity-75"
          />
        </a>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <HomeHero />
      <SupportedBy />
      <HomeStats />
      <AboutExpo />
      <FocusAreas />
      <OdishaAdvantage />
      <HomeShowcase />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            homepageStructuredData
          ).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}