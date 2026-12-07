"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  MapPin,
  Ticket,
} from "lucide-react";

import { Container } from "@/components/ui/Container";
import { Countdown } from "@/app/_components/Countdown";

const calendarUrl =
  "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Odisha+Mining+%26+Infrastructure+International+Expo+2027&dates=20270107/20270111&location=Baramunda+Exhibition+Ground%2C+Bhubaneswar%2C+Odisha";

const PREMIUM_EASE = [0.16, 1, 0.3, 1] as const;

const containerVariants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const textRevealVariants = {
  hidden: {
    opacity: 0,
    y: "100%",
  },
  visible: {
    opacity: 1,
    y: "0%",
    transition: {
      duration: 0.8,
      ease: PREMIUM_EASE,
    },
  },
};

const fadeUpVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: PREMIUM_EASE,
    },
  },
};

export function HomeHero() {
  return (
    <section
      aria-labelledby="home-hero-heading"
      className="relative isolate flex min-h-[100dvh] flex-col justify-center overflow-hidden bg-[#030303] text-white lg:min-h-[650px]"
    >
      {/* Background image (no overlay) — file: public/hero/hero.jpeg */}
      <Image
        src="/hero/home-banner-hero.jpeg"
        alt=""
        aria-hidden="true"
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover object-right"
      />

      <Container className="relative z-10 w-full py-16 lg:py-0">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full max-w-[850px]"
        >
          {/* Small top label */}
          <motion.div
            variants={fadeUpVariants}
            className="flex items-center gap-2.5"
          >
            <motion.span
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: 0.8,
                delay: 0.2,
                ease: PREMIUM_EASE,
              }}
              className="relative block h-[2px] w-7 origin-left bg-[#F9B900]"
            >
              <span className="absolute -right-1 top-1/2 size-1 -translate-y-1/2 rotate-45 bg-[#F9B900]" />
            </motion.span>

            <p className="text-[8.5px] font-semibold normal-case tracking-[0.08em] text-[#F9B900] sm:text-[9.5px]">
              5th Edition · Odisha Mining & Infrastructure International Expo
              2027
            </p>
          </motion.div>

          {/* Main heading - Smooth sentence case */}
          <h1
            id="home-hero-heading"
            className="mt-3.5 max-w-[800px] text-[clamp(1.8rem,3.8vw,3.4rem)] font-semibold normal-case leading-[1.12] tracking-[-0.025em] text-white"
          >
            <span className="block overflow-hidden pb-1">
              <motion.span variants={textRevealVariants} className="block">
                Odisha Mining &amp;
              </motion.span>
            </span>

            <span className="block overflow-hidden pb-1">
              <motion.span variants={textRevealVariants} className="block">
                Infrastructure
              </motion.span>
            </span>

            <span className="block overflow-hidden pb-1.5">
              <motion.span
                variants={textRevealVariants}
                className="block bg-gradient-to-r from-[#FFD65A] via-[#F9B900] to-[#C98E00] bg-clip-text text-transparent"
              >
                International Expo 2027
              </motion.span>
            </span>
          </h1>

          {/* Supporting heading */}
          <motion.p
            variants={fadeUpVariants}
            className="mt-4 max-w-[750px] text-[13px] font-medium leading-relaxed text-white/85 sm:text-[16px]"
          >
            Mining machinery, equipment &amp; infrastructure exhibition in
            Bhubaneswar, India
          </motion.p>

          {/* Description */}
          <motion.p
            variants={fadeUpVariants}
            className="mt-3 max-w-[600px] text-[12px] leading-relaxed text-white/60 sm:text-[14px]"
          >
            Odisha&apos;s focused business across logistics, transportation,
            infrastructure, construction, safety, sustainability, mining
            machinery, mineral processing, and heavy engineering solutions.
          </motion.p>

          {/* Event information */}
          <div
            aria-label="Event details"
            className="mt-5 flex max-w-[750px] flex-wrap gap-x-5 gap-y-2.5"
          >
            <motion.div
              variants={fadeUpVariants}
              className="flex items-center gap-2 text-[9px] font-medium normal-case tracking-[0.02em] text-white/70 sm:text-[10px]"
            >
              <CalendarDays
                aria-hidden="true"
                className="size-3.5 shrink-0 text-[#F9B900]"
              />

              <time
                dateTime="2027-01-07"
                title="7 January 2027 to 10 January 2027"
              >
                7–10 January 2027
              </time>
            </motion.div>

            <motion.div
              variants={fadeUpVariants}
              className="flex items-center gap-2 text-[9px] font-medium normal-case tracking-[0.02em] text-white/70 sm:text-[10px]"
            >
              <MapPin
                aria-hidden="true"
                className="size-3.5 shrink-0 text-[#F9B900]"
              />

              <address className="not-italic">
                Baramunda Exhibition Ground, Bhubaneswar, Odisha
              </address>
            </motion.div>

            <motion.div
              variants={fadeUpVariants}
              className="flex items-center gap-2 text-[9px] font-medium normal-case tracking-[0.02em] text-white/70 sm:text-[10px]"
            >
              <Ticket
                aria-hidden="true"
                className="size-3.5 shrink-0 text-[#F9B900]"
              />

              <span>Free entry for trade visitors</span>
            </motion.div>
          </div>

          {/* Action buttons */}
          <motion.div
            variants={fadeUpVariants}
            className="mt-6 flex flex-wrap gap-2.5"
          >
            <Link
              href="/exhibitor-registration"
              aria-label="Book your stand for Odisha Mining Expo 2027"
              className="group relative inline-flex min-h-11 items-center justify-center gap-2.5 overflow-hidden bg-[#F9B900] px-6 text-[9.5px] font-semibold normal-case tracking-[0.02em] text-[#050505]! transition-all duration-300 hover:bg-[#FFD65A]"
            >
              <span className="relative z-10 flex items-center gap-2.5">
                Book your stand
                <ArrowRight
                  aria-hidden="true"
                  className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
                />
              </span>

              <span
                aria-hidden="true"
                className="absolute inset-0 z-0 bg-white/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
            </Link>

            <Link
              href="/brochure"
              aria-label="View Odisha Mining Expo 2027 brochure"
              className="group inline-flex min-h-11 items-center justify-center gap-2.5 border border-white/15 bg-white/[0.02] px-6 text-[9.5px] font-semibold normal-case tracking-[0.02em] text-white backdrop-blur-sm transition-all duration-300 hover:border-[#F9B900] hover:bg-[#F9B900]/10 hover:text-[#F9B900]"
            >
              Brochure
              <ArrowUpRight
                aria-hidden="true"
                className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>

            <Link
              href={calendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Add Odisha Mining Expo 2027 to Google Calendar"
              className="group hidden min-h-11 items-center justify-center gap-2.5 border border-white/15 bg-white/[0.02] px-6 text-[9.5px] font-semibold normal-case tracking-[0.02em] text-white backdrop-blur-sm transition-all duration-300 hover:border-[#F9B900] hover:bg-[#F9B900]/10 hover:text-[#F9B900] sm:inline-flex"
            >
              Add to calendar
              <CalendarDays
                aria-hidden="true"
                className="size-3.5 transition-transform duration-300 group-hover:rotate-6"
              />
            </Link>
          </motion.div>

          {/* Countdown */}
          <motion.div
            variants={fadeUpVariants}
            className="mt-6 max-w-[650px] border-t border-white/10 pt-4 [&>div]:!mt-1"
          >
            <Countdown />
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}