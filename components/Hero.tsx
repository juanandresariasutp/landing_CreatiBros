import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { buildImageUrl } from "@/lib/cloudinary";
import { ScrollAnimator } from "./ScrollAnimator";

export function Hero() {
  const bgImage = buildImageUrl("", "hero-bg.jpg");
  const phoneNumber = process.env.NEXT_PUBLIC_WA_NUMBER || "";
  const wpText = "Hola Creatibros, me gustaría obtener más información y agendar una sesión con ustedes.";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(wpText)}`;

  return (
    <section className="relative flex min-h-[calc(100svh-64px)] items-center overflow-hidden lg:min-h-[calc(100svh-80px)]">
      {/* Background Image */}
      <ScrollAnimator animation="scaleOut" className="absolute inset-0 z-0">
        <Image
          src={bgImage}
          alt="Creatibros Producción Audiovisual"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-cb-dark/65 dark:bg-cb-dark/80 transition-colors" />
        <div className="absolute inset-0 bg-gradient-to-l from-cb-purple/55 via-cb-purple/15 to-cb-dark/80" />
      </ScrollAnimator>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="grid items-center gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
          <div className="max-w-2xl text-left">
            <ScrollAnimator animation="fadeInUp" delay={60}>
              <div className="mb-4 flex items-center justify-between gap-4 sm:mb-5 lg:mb-7 lg:justify-start">
                <div className="flex items-center gap-3 sm:gap-4">
                  <span className="h-px w-7 bg-cb-yellow sm:w-10" />
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-cb-yellow sm:text-sm sm:tracking-[0.22em]">
                    CreatiBros Agencia Creativa en Pereira
                  </span>
                </div>
                <span className="brand-logo h-[62px] w-[82px] shrink-0 text-cb-yellow drop-shadow-[0_10px_18px_rgba(0,0,0,0.35)] sm:h-[72px] sm:w-24 lg:hidden" aria-label="CreatiBros" />
              </div>
            </ScrollAnimator>

            <ScrollAnimator animation="fadeInUp" delay={180}>
              <h1 className="mb-4 font-arsenica text-[clamp(2.65rem,11.5vw,3.75rem)] font-bold leading-[1.01] text-cb-white text-balance sm:mb-6 xl:text-7xl">
                Tu visión merece una historia que <span className="text-cb-yellow">se sienta.</span>
              </h1>
            </ScrollAnimator>

            <ScrollAnimator animation="fadeInUp" delay={300}>
              <p className="mb-6 max-w-xl text-base font-light leading-relaxed text-cb-white/85 sm:mb-8 sm:text-lg md:text-xl lg:mb-9">
                Fotografía, producción audiovisual y estrategia creativa para convertir ideas, marcas y momentos en imágenes que dejan huella.
              </p>
            </ScrollAnimator>

            <ScrollAnimator animation="fadeInUp" delay={420}>
              <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
                <Link
                  href="/portafolio"
                  className="group flex items-center justify-center gap-2 rounded-full bg-cb-yellow px-7 py-3.5 text-base font-semibold text-cb-dark shadow-[0_10px_30px_rgba(255,222,0,0.28)] transition-all duration-300 hover:bg-cb-white md:py-4 md:text-lg"
                >
                  Ver portafolio
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center rounded-full border border-cb-white/25 bg-cb-purple/35 px-7 py-3.5 text-base font-medium text-cb-white backdrop-blur-md transition-all duration-300 hover:bg-cb-purple/55 md:py-4 md:text-lg"
                >
                  Hablemos de tu idea
                </a>
              </div>
            </ScrollAnimator>
          </div>

          <ScrollAnimator animation="fadeInRight" delay={180} className="relative hidden min-h-[420px] items-center justify-end lg:flex">
            <span className="brand-logo relative z-10 h-[190px] w-[252px] text-cb-yellow sm:h-[245px] sm:w-[325px] lg:h-[320px] lg:w-[425px] lg:mr-8 drop-shadow-[0_18px_28px_rgba(0,0,0,0.35)]" aria-label="CreatiBros" />
          </ScrollAnimator>
        </div>
      </div>
    </section>
  );
}
