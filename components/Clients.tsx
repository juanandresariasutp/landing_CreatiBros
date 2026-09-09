"use client";

import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import { ScrollAnimator } from "./ScrollAnimator";

type CloudinaryImage = {
  publicId: string;
  format: string;
  url: string;
};

const FALLBACK_LOGOS: CloudinaryImage[] = [];

export function Clients() {
  const [logos, setLogos] = useState<CloudinaryImage[]>(FALLBACK_LOGOS);
  const [emblaRef] = useEmblaCarousel(
    { loop: true, dragFree: true, align: "center" },
    [Autoplay({ delay: 3000, stopOnInteraction: false })]
  );

  useEffect(() => {
    let isMounted = true;

    async function loadLogos() {
      try {
        const res = await fetch("/api/cloudinary/images?folder=clientes", {
          cache: "no-store",
        });

        if (!res.ok) {
          return;
        }

        const data = (await res.json()) as { images?: CloudinaryImage[] };
        if (isMounted && data.images && data.images.length > 0) {
          setLogos(data.images);
        }
      } catch (error) {
        console.error("No se pudieron cargar los logos:", error);
      }
    }

    loadLogos();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section id="clientes" className="relative py-20 lg:py-24 bg-gradient-to-br from-cb-cream via-cb-white to-cb-yellow/20 dark:from-cb-dark dark:via-cb-navy/45 dark:to-cb-dark border-y border-cb-purple/15 dark:border-cb-yellow/15 overflow-hidden transition-colors duration-300">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-24 -top-32 h-[430px] w-[430px] rounded-full bg-cb-purple/15 dark:bg-cb-purple/25 blur-[110px]" />
        <div className="absolute -left-24 -bottom-40 h-[360px] w-[360px] rounded-full bg-cb-yellow/25 dark:bg-cb-yellow/10 blur-[110px]" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollAnimator animation="fadeInUp" delay={40}>
          <div className="flex items-center justify-center gap-3 mb-4 text-cb-purple dark:text-cb-yellow">
            <span className="h-px w-8 bg-current" />
            <span className="text-xs font-bold tracking-[0.2em] uppercase">Nuestra comunidad</span>
            <span className="h-px w-8 bg-current" />
          </div>
          <h3 className="text-center font-arsenica text-3xl md:text-4xl font-bold text-cb-dark dark:text-cb-white mb-12">
            Marcas que confían en nuestro foco
          </h3>
        </ScrollAnimator>

        <ScrollAnimator animation="fadeInUp" delay={140}>
          {logos.length === 0 && (
            <p className="text-center text-cb-dark/65 dark:text-cb-white/70 mb-8">
              Los logos de nuestros clientes estarán disponibles pronto. 
            </p>
          )}
        </ScrollAnimator>

        <ScrollAnimator animation="scaleIn" delay={240}>
          <div className="overflow-hidden cursor-grab active:cursor-grabbing" ref={emblaRef}>
            <div className="flex">
              {logos.map((logo) => (
                <div
                  key={logo.publicId}
                  className="flex-[0_0_68%] xs:flex-[0_0_50%] sm:flex-[0_0_33.33%] md:flex-[0_0_25%] lg:flex-[0_0_20%] min-w-0 px-2.5 sm:px-3"
                >
                  <div className="relative h-32 md:h-36 rounded-2xl bg-cb-dark/95 dark:bg-cb-white/[0.07] border border-cb-purple/20 dark:border-cb-white/10 shadow-[0_12px_35px_rgba(90,31,140,0.12)] dark:shadow-[0_14px_40px_rgba(0,0,0,0.22)] transition-all duration-300 hover:-translate-y-1 hover:border-cb-yellow/70 dark:hover:border-cb-yellow/60">
                    <Image
                      src={logo.url}
                      alt={`Logo ${logo.publicId}`}
                      fill
                      sizes="(max-width: 640px) 68vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
                      className="object-contain p-5 md:p-6"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollAnimator>
      </div>
    </section>
  );
}
