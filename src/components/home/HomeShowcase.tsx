"use client";

import {
  Fragment,
  useEffect,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import {
  participantLogos,
  presentExhibitorLogos,
} from "@/data/site";
import { Gallery } from "./gallery-video";

const ease = [0.16, 1, 0.3, 1] as const;

/* ---------------- Logo Website Links ---------------- */

const participantLogoLinks: Record<string, string> = {
  // "SANY.jpg": "https://www.sanyglobal.com/",
  // "tata-hitachi.jpg": "https://www.tatahitachi.co.in/",
};

const exhibitorLogoLinks: Record<string, string> = {
  // "artboard-1.png": "https://example.com/",
  // "artboard-2.png": "https://example.com/",
};

/* ---------------- Organiser and Partners ---------------- */

// Kisi logo ka link lagana ho to uske url: "" mein website daalein
const organiserUrl = "https://www.futurextrade.com/";

// Har [ ] ek line hai
const partnerRows = [
  [
    {
      title: "Platinum Partner",
      logos: [
        { name: "Vedanta", src: "/logo/vedanta-new.png", url: "https://vedantaaluminium.com/" },
      ],
    },
    {
      title: "Lanyard Partner",
      logos: [
        { name: "Mr Crusher", src: "/image/crusher.png", url: "https://mrcrushers.in/" },
      ],
    },
    {
      title: "Co-Partners",
      logos: [
        { name: "MCL", src: "/logo/mcl.png", url: "https://www.mahanadicoal.in/Welcome.php" },
        { name: "Kalinga Commercial Corporation", src: "/logo/kalinga.png", url: "https://kalingacommercial.com/" },
      ],
    },
  ],
  [
    {
      title: "Aluminium Partner",
      logos: [
        { name: "NALCO", src: "/logo/nalco-logo.png", url: "https://nalcoindia.com/" },
      ],
    },
    {
      title: "Lubricant Partner",
      logos: [
        { name: "HP", src: "/logo/hp.png", url: "https://www.hindustanpetroleum.com/" },
      ],
    },
    {
      title: "Tyre Partner",
      logos: [
        { name: "BKT", src: "/logo/bkt.png", url: "https://www.bkt-tires.com/" },
      ],
    },
    {
      title: "Equipment Partner",
      logos: [
        { name: "XCMG", src: "/logo/xcmg.png", url: "https://www.xcmgglobal.com/" },
      ],
    },
  ],
  [
    {
      title: "Mining Partners",
      logos: [
        { name: "IREL (India) Limited", src: "/logo/irel.png", url: "https://www.irel.co.in/" },
        { name: "MGM", src: "/logo/mgm.png", url: "https://www.mgmgroup.in/" },
        { name: "SNM Group", src: "/logo/snm.png", url: "https://www.snmgroups.in/" },
        { name: "Serajuddin", src: "/logo/seraj.png", url: "https://serajuddinmines.com/" },
      ],
    },
  ],
  [
    {
      title: "Partners",
      logos: [
        { name: "QGreen", src: "/logo/q-green.png", url: "https://www.qgreentech.com/" },
        { name: "Qualicon Infra", src: "/logo/qualicon.png", url: "" },
      ],
    },
    {
      title: "Hospital Partner",
      logos: [
        { name: "Sushruta Hospital & Trauma Care", src: "/logo/sushruta.webp", url: "https://sushrutahospital.org/" },
      ],
    },
  ],
  [
    {
      title: "Outdoor Partner",
      logos: [
        { name: "Torrent Advertisers", src: "/logo/torrent.webp", url: "https://www.torrentadvertisers.com/" },
      ],
    },
    {
      title: "Security Partner",
      logos: [
        { name: "Loyal", src: "/logo/loyal.png", url: "https://loyalsecurityservices.org/" },
      ],
    },
    {
      title: "Event Partner",
      logos: [
        { name: "Ad-Ventures Advertising", src: "/logo/adventure.png", url: "" },
      ],
    },
  ],
];

/* ---------------- Media Partners Links ---------------- */

const mediaPartners = [
  { name: "NBM&CW", file: "nbm.png", url: "https://www.nbmcw.com/" },
  { name: "CT Today", file: "ct-today.png", url: "https://www.constructiontechnology.in/" },
  { name: "Cosmo World", file: "cosmo.png", url: "https://ecosmoworld.com/" },
  { name: "Construction Times", file: "construction-times.png", url: "https://www.constructiontimes.co.in/" },
  { name: "Equipment Times", file: "equipment_times.png", url: "https://www.equipmenttimes.in/" },
  { name: "Motor India", file: "motor-india-dark.png", url: "https://www.motorindiaonline.in/" },
  { name: "B2B Purchase", file: "b2b.jpeg", url: "https://b2bpurchase.com/" },
  { name: "ITMPL", file: "itmpl.png", url: "https://itmgroupmedia.com/" },
  { name: "India Mining Review", file: "india-mining.png", url: "https://www.indiaminingreview.com/" },
  { name: "Building & Construction Update", file: "bcu.png", url: "https://buildconmedia.in/" },
  { name: "Equipment India", file: "equip.jpeg", url: "https://equipmentindia.com/" },
  { name: "Sambad Digital", file: "sambad.png", url: "https://sambaddigital.com/" },
  { name: "Success Trade Special", file: "success-trade.png", url: "https://successtradespecial.blogspot.com" },
] as const;

/* ---------------- Reusable Logo Link ---------------- */

function LogoLink({
  href = "#",
  children,
  className = "",
  tabIndex,
}: {
  href?: string;
  children: ReactNode;
  className?: string;
  tabIndex?: number;
}) {
  const url = href.trim();
  const hasLink = url !== "" && url !== "#";

  if (!hasLink) {
    return <div className={className}>{children}</div>;
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={tabIndex}
      className={className}
    >
      {children}
    </a>
  );
}

/* ---------------- Main Component ---------------- */

export function HomeShowcase() {
  return (
    <>
      <Gallery />
      <PresentExhibitors />
      <Participants />
      <Partners />
      <FinalCTA />
    </>
  );
}

/* ---------------- Present Exhibitors ---------------- */

function PresentExhibitors() {
  return (
    <section
      aria-labelledby="present-exhibitors-heading"
      className="overflow-hidden border-y border-zinc-200 bg-[#f4f4f1] py-16"
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease }}
        >
          <Eyebrow>Present Exhibitors</Eyebrow>

          <h2
            id="present-exhibitors-heading"
            className="mt-4 max-w-3xl text-[clamp(1.9rem,3vw,3.2rem)] font-black leading-[1.04] tracking-[-.045em] text-zinc-950"
          >
            Meet the leading brands
            <span className="text-brand">
              {" "}exhibiting at the expo.
            </span>
          </h2>
        </motion.div>
      </Container>

      <LogoMarquee
        logos={presentExhibitorLogos}
        folder="/logo"
        duration={54.44}
        grayscale={false}
        links={exhibitorLogoLinks}
      />
    </section>
  );
}

/* ---------------- Past Participants ---------------- */

function Participants() {
  return (
    <section
      aria-labelledby="participants-heading"
      className="overflow-hidden border-y border-zinc-200 bg-[#f4f4f1] py-16"
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease }}
        >
          <Eyebrow>Past Participants</Eyebrow>

          <h2
            id="participants-heading"
            className="mt-4 max-w-3xl text-[clamp(1.9rem,3vw,3.2rem)] font-black leading-[1.04] tracking-[-.045em] text-zinc-950"
          >
            Leading brands that have been
            <span className="text-brand">
              {" "}part of the expo.
            </span>
          </h2>
        </motion.div>
      </Container>

      <LogoMarquee
        logos={participantLogos}
        folder="/image"
        duration={35}
        grayscale={true}
        links={participantLogoLinks}
      />
    </section>
  );
}

/* ---------------- Reusable Logo Marquee ---------------- */

function LogoMarquee({
  logos,
  folder,
  duration = 35,
  grayscale = false,
  links = {},
}: {
  logos: readonly (readonly [string, string])[];
  folder: string;
  duration?: number;
  grayscale?: boolean;
  links?: Record<string, string>;
}) {
  const repeatedLogos = [...logos, ...logos];

  return (
    <div className="group relative mt-10 overflow-hidden">

      {/* Left Gradient */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#f4f4f1] to-transparent sm:w-32"
      />

      {/* Right Gradient */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#f4f4f1] to-transparent sm:w-32"
      />

      {/* Infinite Scroll Animation */}

      <motion.div
        className="flex w-max"
        animate={{
          x: ["0%", "-50%"],
        }}
        transition={{
          x: {
            duration,
            repeat: Infinity,
            ease: "linear",
          },
        }}
      >
        {repeatedLogos.map(([name, file], i) => {
          const isDuplicate = i >= logos.length;
          const websiteUrl = links[file] ?? "#";

          return (
            <div
              key={`${file}-${i}`}
              aria-hidden={isDuplicate}
              className="relative h-24 w-40 shrink-0 border-y border-r border-zinc-200 bg-white sm:h-28 sm:w-48"
            >
              <LogoLink
                href={websiteUrl}
                tabIndex={isDuplicate ? -1 : 0}
                className="relative block h-full w-full"
              >
                <Image
                  src={`${folder}/${file}`}
                  alt={isDuplicate ? "" : name}
                  fill
                  sizes="(min-width: 640px) 192px, 160px"
                  className={`object-contain p-5 transition duration-300 ${
                    grayscale
                      ? "grayscale opacity-70 hover:grayscale-0 hover:opacity-100"
                      : "hover:scale-105"
                  }`}
                />
              </LogoLink>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}

/* ---------------- Partners ---------------- */

function Partners() {
  return (
    <section
      aria-label="Event partners and organiser"
      className="bg-white py-14"
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease }}
          className="border border-zinc-200"
        >
          {/* Organiser */}

          <div className="flex justify-center">
            <PartnerGroup
              title="Organiser"
              logos={[
                {
                  name: "Futurex Trade Fair & Events Pvt. Ltd.",
                  src: "/image/logo.png",
                  url: organiserUrl,
                },
              ]}
            />
          </div>

          {/* Partner rows (PDF wale order mein) */}

          {partnerRows.map((row) => (
            <div
              key={row[0].title}
              className="flex flex-wrap justify-center divide-zinc-200 border-t border-zinc-200 md:flex-nowrap md:divide-x"
            >
              {row.map((group) => (
                <PartnerGroup key={group.title} {...group} />
              ))}
            </div>
          ))}

          {/* Media Partners */}

          <div className="group relative border-t border-zinc-200 px-7 py-12 text-center">
            <h3 className="mb-10 text-[13px] font-extrabold uppercase tracking-[.18em] text-zinc-950">
              Media Partners
            </h3>

            {/* Tablet aur desktop par 3 rows: 4 + 5 + 4 */}

            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-8 lg:gap-x-10">
              {mediaPartners.map(({ name, file, url }, index) => (
                <Fragment key={name}>
                  {(index === 4 || index === 9) && (
                    <li aria-hidden="true" className="hidden h-0 w-full md:-my-4 md:block" />
                  )}

                  <li className="w-[110px] md:w-[100px] lg:w-[140px]">
                    <LogoLink href={url} className="relative block h-[80px] w-full">
                      <Image
                        src={`/logo/${file}`}
                        alt={name}
                        fill
                        sizes="160px"
                        className="object-contain transition-opacity duration-300 hover:opacity-75"
                      />
                    </LogoLink>
                  </li>
                </Fragment>
              ))}
            </ul>

            {/* Bottom Hover Line */}

            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-brand transition-transform duration-500 group-hover:scale-x-100"
            />
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

/* ---------------- Equal Size Logo ---------------- */

// Sabhi partner logos ka size yahan se control hota hai
const LOGO_AREA = 8500; // har logo lagbhag itni jagah lega (px²)
const LOGO_MAX_W = 190;
const LOGO_MAX_H = 90;

type Fit = {
  width: number;
  ratio: number;
  imgWidth: number;
  left: number;
  top: number;
};

// Image ke andar ki khaali white / transparent jagah hata kar asli logo naapta hai
function measureLogo(img: HTMLImageElement): Fit | null {
  const k = Math.min(1, 400 / Math.max(img.naturalWidth, img.naturalHeight));
  const w = Math.round(img.naturalWidth * k);
  const h = Math.round(img.naturalHeight * k);

  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;

  const ctx = canvas.getContext("2d");
  if (!ctx || !w || !h) return null;

  ctx.drawImage(img, 0, 0, w, h);
  const { data } = ctx.getImageData(0, 0, w, h);

  let x1 = w;
  let y1 = h;
  let x2 = -1;
  let y2 = -1;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const empty =
        data[i + 3] < 20 ||
        (data[i] > 240 && data[i + 1] > 240 && data[i + 2] > 240);

      if (empty) continue;

      x1 = Math.min(x1, x);
      y1 = Math.min(y1, y);
      x2 = Math.max(x2, x);
      y2 = Math.max(y2, y);
    }
  }

  if (x2 < 0) return null;

  const cw = x2 - x1 + 1;
  const ch = y2 - y1 + 1;
  const ratio = cw / ch;

  const width = Math.min(
    Math.sqrt(LOGO_AREA * ratio),
    LOGO_MAX_W,
    LOGO_MAX_H * ratio,
  );

  return {
    width,
    ratio,
    imgWidth: (w / cw) * 100,
    left: (-x1 / cw) * 100,
    top: (-y1 / ch) * 100,
  };
}

function FitLogo({
  src,
  alt,
  scale = 1,
}: {
  src: string;
  alt: string;
  scale?: number;
}) {
  const [fit, setFit] = useState<Fit | null>(null);

  useEffect(() => {
    let active = true;
    const img = new window.Image();

    img.onload = () => {
      if (active) setFit(measureLogo(img));
    };
    img.src = src;

    return () => {
      active = false;
    };
  }, [src]);

  return (
    <span
      className="relative block max-w-full overflow-hidden transition-opacity duration-300 hover:opacity-75"
      style={
        fit
          ? { width: fit.width * scale, aspectRatio: fit.ratio }
          : { width: "100%", height: "100%" }
      }
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className={
          fit ? "absolute h-auto max-w-none" : "h-full w-full object-contain"
        }
        style={
          fit
            ? {
                width: `${fit.imgWidth}%`,
                left: `${fit.left}%`,
                top: `${fit.top}%`,
              }
            : undefined
        }
      />
    </span>
  );
}

/* ---------------- Partner Group ---------------- */

function PartnerGroup({
  title,
  logos,
}: {
  title: string;
  logos: { name: string; src: string; url: string; scale?: number }[];
}) {
  return (
    <article
      // Zyada logo wale group ko zyada jagah milti hai
      style={{ "--count": logos.length } as CSSProperties}
      className="group relative flex w-full min-w-0 flex-col items-center px-6 py-10 md:w-auto md:px-3 lg:px-6 md:flex-[var(--count)_1_0%]"
    >
      <h3 className="mb-7 text-center text-[13px] font-extrabold uppercase tracking-[.14em] text-zinc-950">
        {title}
      </h3>

      <div className="flex w-full flex-wrap items-center justify-center gap-8 md:flex-nowrap">
        {logos.map(({ name, src, url, scale }) => (
          <LogoLink
            key={name}
            href={url}
            className="flex h-[90px] w-[200px] min-w-0 max-w-full items-center justify-center md:w-full"
          >
            <FitLogo src={src} alt={name} scale={scale} />
          </LogoLink>
        ))}
      </div>

      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-brand transition-transform duration-500 group-hover:scale-x-100"
      />
    </article>
  );
}

/* ---------------- Final CTA ---------------- */

function FinalCTA() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="relative overflow-hidden bg-brand"
    >
      {/* Background Pattern */}

      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 700 300"
        className="pointer-events-none absolute right-0 top-0 h-full w-[55%] opacity-[.12]"
        preserveAspectRatio="none"
      >
        <path
          d="M170-30 720 250M300-30 790 210M440-30 840 150"
          stroke="#000"
        />
      </svg>

      <Container className="relative flex flex-col gap-8 py-14 lg:flex-row lg:items-end lg:justify-between lg:py-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease }}
        >
          <p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-black">
            Exhibit · Engage · Grow
          </p>

          <h2
            id="final-cta-heading"
            className="mt-3 max-w-3xl text-[clamp(2rem,3.4vw,3.8rem)] font-black leading-[1.02] tracking-[-.05em] text-black"
          >
            Unlock endless business possibilities at India&apos;s
            mining revolution
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-black/75">
            India is the world&apos;s next mining powerhouse.
            Be where the growth is — 07–10 January 2027,
            Bhubaneswar.
          </p>
        </motion.div>

        <div className="flex flex-wrap gap-3">

          {/* Exhibitor Registration */}

          <ButtonLink
            href="/exhibitor-registration"
            variant="dark"
            aria-label="Register as an exhibitor for Odisha Mining Expo 2027"
            className="
              !border-[#1A1A1A]
              !bg-[#1A1A1A]
              !text-white
              hover:!border-white
              hover:!bg-white
              hover:!text-[#111111]
            "
          >
            Exhibit Now
          </ButtonLink>

          {/* Visitor Registration */}

          <ButtonLink
            href="/visitor-registration"
            variant="dark"
            aria-label="Register as a visitor for Odisha Mining Expo 2027"
            className="
              !border-[#1A1A1A]
              !bg-[#1A1A1A]
              !text-white
              hover:!border-white
              hover:!bg-white
              hover:!text-[#111111]
            "
          >
            Register to Visit — Free
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

/* ---------------- Eyebrow ---------------- */

function Eyebrow({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className="h-[2px] w-10 bg-brand"
      />

      <p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-zinc-950">
        {children}
      </p>
    </div>
  );
}