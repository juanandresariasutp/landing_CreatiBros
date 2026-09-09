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
    <section className="relative min-h-[calc(100svh-80px)] flex items-center overflow-hidden">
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

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 lg:pt-32 lg:pb-20">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr] items-center gap-10 lg:gap-6">
          <div className="max-w-2xl text-left">
            <ScrollAnimator animation="fadeInUp" delay={60}>
              <div className="flex items-center gap-4 mb-7">
                <span className="h-px w-10 bg-cb-yellow" />
                <span className="text-cb-yellow text-sm font-semibold tracking-[0.22em] uppercase">
                  Agencia creativa colombiana
                </span>
              </div>
            </ScrollAnimator>

            <ScrollAnimator animation="fadeInUp" delay={180}>
              <h1 className="font-arsenica text-5xl sm:text-6xl xl:text-7xl font-bold text-cb-white leading-[1.02] mb-7 text-balance">
                Tu visión merece una historia que <span className="text-cb-yellow">se sienta.</span>
              </h1>
            </ScrollAnimator>

            <ScrollAnimator animation="fadeInUp" delay={300}>
              <p className="text-lg md:text-xl text-cb-white/85 mb-9 max-w-xl font-light leading-relaxed">
                Fotografía, producción audiovisual y estrategia creativa para convertir ideas, marcas y momentos en imágenes que dejan huella.
              </p>
            </ScrollAnimator>

            <ScrollAnimator animation="fadeInUp" delay={420}>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 bg-cb-yellow hover:bg-cb-white text-cb-dark px-7 py-4 rounded-full text-base md:text-lg font-semibold transition-all duration-300 justify-center shadow-[0_10px_30px_rgba(255,222,0,0.28)]"
                >
                  Hablemos de tu idea
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
                <Link
                  href="/portafolio"
                  className="flex items-center justify-center bg-cb-purple/35 hover:bg-cb-purple/55 text-cb-white px-7 py-4 rounded-full text-base md:text-lg font-medium backdrop-blur-md border border-cb-white/25 transition-all duration-300"
                >
                  Explorar proyectos
                </Link>
              </div>
            </ScrollAnimator>
          </div>

          <ScrollAnimator animation="fadeInRight" delay={180} className="relative flex min-h-[260px] sm:min-h-[330px] lg:min-h-[500px] items-center justify-center lg:justify-end">
            <span className="brand-logo relative z-10 h-[190px] w-[252px] text-cb-yellow sm:h-[245px] sm:w-[325px] lg:h-[320px] lg:w-[425px] lg:mr-8 drop-shadow-[0_18px_28px_rgba(0,0,0,0.35)]" aria-label="CreatiBros" />
          </ScrollAnimator>
        </div>
      </div>
    </section>
  );
}
