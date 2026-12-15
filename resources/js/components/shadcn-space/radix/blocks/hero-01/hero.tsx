"use client";

import { Button } from "@/components/ui/button";
import { motion } from "motion/react";
import { ArrowUpRight, Award, Code2, type LucideIcon } from "lucide-react";
import { Icon as Iconify } from "@iconify/react";
import { Link, usePage } from "@inertiajs/react";
import { toUrl } from "@/lib/utils";
import { dashboard, register } from "@/routes";

type FloatingIcon = {
  label: string;
  /** Tailwind classes positioning the floating icon over the image */
  position: string;
  /** Image file (rendered without the badge) */
  src?: string;
  /** Lucide icon rendered in a round badge */
  icon?: LucideIcon;
  /** Iconify icon name (e.g. "logos:react") rendered in a round badge */
  iconify?: string;
  /** Tailwind size classes (image size, or badge size for icon/iconify) */
  size?: string;
  float?: number[];
  floatDelay?: number;
};

type HeroImageProps = {
  src: string;
  alt: string;
  icons: FloatingIcon[];
  enterDelay?: number;
  className?: string;
  imgClassName?: string;
};

const badgeClass =
  "flex items-center justify-center rounded-full bg-background/70 text-[#0d6efd] border border-border";

function FloatingIconView({ label, src, icon: LIcon, iconify, size }: FloatingIcon) {
  if (src) {
    return <img src={src} alt={label} className={`${size ?? "lg:size-16 size-12"} object-contain drop-shadow-lg`} />;
  }
  if (!iconify && !LIcon) return null;
  return (
    <span aria-label={label} className={`${size ?? "lg:size-14 size-11"} ${badgeClass}`}>
      {iconify ? <Iconify icon={iconify} className="size-1/2" /> : LIcon && <LIcon className="size-1/2" />}
    </span>
  );
}

// Static image with floating icon badges (same motion as the web-development bento card)
function HeroImage({ src, alt, icons, enterDelay = 0, className = "", imgClassName = "" }: HeroImageProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: enterDelay, ease: "easeInOut" }}
      className={`relative ${className}`}
    >
      <img
        src={src}
        alt={alt}
        className={`w-full h-auto rounded-2xl shadow-lg shadow-black/5 ${imgClassName}`}
      />
      {icons.map((item) => (
        <motion.div
          key={item.label}
          className={`absolute z-10 ${item.position}`}
          animate={{ y: item.float ?? [-6, 6, -6] }}
          transition={{ duration: 3, ease: "easeInOut", repeat: Infinity, delay: item.floatDelay ?? 0 }}
        >
          <FloatingIconView {...item} />
        </motion.div>
      ))}
    </motion.div>
  );
}

function HeroSection() {
  const { auth } = usePage().props;

  return (
    <section className="relative">
      <div className="w-full h-full relative">
        <div className="relative w-full pt-0 md:pt-16 pb-6 md:pb-10">
          <div className="w-full mx-auto relative z-10 max-w-7xl xl:px-16 lg:px-8 px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              {/* Left Column: Greeting, Text, Button */}
              <div className="flex flex-col text-left items-start gap-6">
                <motion.h1
                  initial={{ opacity: 0, y: 32 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, ease: "easeInOut" }}
                  className="lg:text-5xl md:text-4xl text-3xl font-medium leading-tight"
                >
                  Üdvözöljük a{" "}
                  <span className="text-[#0d6efd]">
                    Paksi Informatika
                  </span>{" "}
                  oldalán!
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 32 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 0.1, ease: "easeInOut" }}
                  className="text-base md:text-lg font-normal text-muted-foreground leading-relaxed"
                >
                  A Paksi Informatika több mint 20 éve kínál vállalati IT megoldásokat – szerverüzemeltetés, hálózatépítés, beléptető rendszerek, webfejlesztés és digitális infrastruktúra-fejlesztés pályázatokhoz is. Megbízható partner a digitalizációban!
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 32 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 0.2, ease: "easeInOut" }}
                  className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pt-2 w-full"
                >
                  <Button asChild className="relative text-sm cursor-pointer hover:bg-primary/80 font-medium rounded-full h-12 p-1 ps-6 pe-14 group transition-all duration-500 hover:ps-14 hover:pe-6 w-fit overflow-hidden">
                    <Link href={toUrl(auth?.user ? dashboard() : register())}>
                      <span className="relative z-10 transition-all duration-500">
                        Részletek
                      </span>
                      <span className="absolute right-1 w-10 h-10 bg-background text-foreground rounded-full flex items-center justify-center transition-all duration-500 group-hover:right-[calc(100%-44px)] group-hover:rotate-45">
                        <ArrowUpRight size={16} />
                      </span>
                    </Link>
                  </Button>
                  <div className="flex items-center gap-3">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#0d6efd]/10 text-[#0d6efd]">
                      <Award className="size-6" />
                    </span>
                    <div className="flex flex-col items-start leading-tight">
                      <span className="text-lg font-semibold text-foreground">
                        20+ év szakmai tapasztalat
                      </span>
                      <span className="text-xs sm:text-sm font-normal text-muted-foreground">
                        vállalati IT megoldásokban
                      </span>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Right Column: Image collage (floating like services/web-development card) */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4 w-full max-w-xl mx-auto lg:max-w-none">
                <div className="flex flex-col gap-3 sm:gap-4">
                  <HeroImage
                    src="/images/hero/pikft-1.png"
                    alt="Szerverüzemeltetés és felhő megoldások - Paksi Informatika"
                    enterDelay={0.15}
                    className="z-20"
                    icons={[
                      {
                        label: "Szerverüzemeltetés",
                        src: "/images/hero/pikft-1-ico.png",
                        position: "bottom-5 right-4",
                        float: [-6, 6, -6],
                      },
                    ]}
                  />
                  <HeroImage
                    src="/images/hero/pikft-3.png"
                    alt="Webfejlesztés - Paksi Informatika"
                    enterDelay={0.35}
                    icons={[
                      {
                        label: "Laravel",
                        iconify: "logos:laravel",
                        size: "lg:size-10 size-8",
                        position: "top-5 left-[8%]",
                        float: [-6, 6, -6],
                        floatDelay: 1,
                      },
                      {
                        label: "Webfejlesztés",
                        icon: Code2,
                        size: "lg:size-10 size-8",
                        position: "top-4 left-[32%]",
                        float: [6, -6, 6],
                        floatDelay: 0.6,
                      },
                      {
                        label: "React",
                        iconify: "logos:react",
                        size: "lg:size-10 size-8",
                        position: "top-4 right-[32%]",
                        float: [-6, 6, -6],
                        floatDelay: 0.3,
                      },
                      {
                        label: "Tailwind CSS",
                        iconify: "logos:tailwindcss-icon",
                        size: "lg:size-10 size-8",
                        position: "top-4 right-[8%]",
                        float: [6, -6, 6],
                        floatDelay: 0.9,
                      },
                    ]}
                  />
                </div>
                <HeroImage
                  src="/images/hero/pikft-2.png"
                  alt="Beléptető rendszerek - Paksi Informatika"
                  enterDelay={0.25}
                  className="h-full"
                  imgClassName="h-full object-cover"
                  icons={[
                    {
                      label: "Beléptető rendszerek",
                      src: "/images/hero/pikft-2-ico.png",
                      size: "lg:size-28 size-20",
                      position: "inset-0 m-auto size-fit",
                      float: [11, -11, 11],
                      floatDelay: 0.5,
                    },
                  ]}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
