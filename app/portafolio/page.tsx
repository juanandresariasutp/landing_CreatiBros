import { Contact } from "@/components/Contact";
import Link from "next/link";
import Image from "next/image";
import { portfolioCategories } from "@/lib/portfolio-data";
import { buildImageUrl } from "@/lib/cloudinary";
import { getCoverImageFromFolder } from "@/lib/cloudinary-actions";
import { ScrollAnimator } from "@/components/ScrollAnimator";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Portafolio de fotografía y video en Pereira",
  description:
    "Explora nuestro portafolio de bodas, quince años, cumpleaños, primeras comuniones, grados, retratos, marcas y producciones audiovisuales en el Eje Cafetero.",
  path: "/portafolio",
  keywords: ["portafolio fotógrafos Pereira", "fotografía de bodas Pereira", "fotografía de quince años Pereira", "fotografía de eventos Eje Cafetero"],
});

export const revalidate = 300;

export default async function PortafolioPage() {
  const portfolioHeroBg = buildImageUrl("", "hero-portafolio2.jpg");
  const safeFallbackCover = portfolioHeroBg;

  const categoriesWithCovers = await Promise.all(
    portfolioCategories.map(async (category) => {
      const controlledCover = await getCoverImageFromFolder(`portafolio/${category.slug}`);

      return {
        ...category,
        dynamicCoverUrl:
          controlledCover?.url ??
          safeFallbackCover,
      };
    })
  );

  const eventos = categoriesWithCovers.filter((c) => c.group === "Eventos");
  const servicios = categoriesWithCovers.filter((c) => c.group === "Servicios Profesionales");

  return (
    <main className="bg-cb-white dark:bg-cb-dark min-h-screen text-cb-dark dark:text-cb-white font-sans selection:bg-cb-purple selection:text-white transition-colors duration-300">
      {/* Hero Section Persuasivo */}
      <section className="relative flex min-h-[420px] items-center overflow-hidden border-b border-cb-white/10 sm:min-h-[460px] lg:min-h-[520px] lg:h-[68svh] lg:max-h-[680px]">
        <div className="absolute inset-0 z-0">
          <Image
            src={portfolioHeroBg}
            alt="Portafolio Creatibros"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-cb-dark/75" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-10 text-cb-white sm:px-6 md:py-12 lg:px-8 lg:py-14">
          <ScrollAnimator animation="fadeInUp" className="max-w-3xl">
            <p className="text-cb-yellow font-semibold tracking-[0.2em] uppercase text-sm mb-4 flex items-center gap-4">
              <span className="w-12 h-px bg-cb-yellow"></span>
              Nuestro Trabajo
            </p>
            <h1 className="mb-5 font-arsenica text-[clamp(2.75rem,5vw,4.75rem)] font-bold leading-[1.02]">
              Instantes fugaces, <br />
              <span className="text-cb-yellow italic">legados eternos.</span>
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-cb-white/90 sm:text-lg md:text-xl">
              No tomamos fotografías; capturamos la esencia de tu historia. Ya sea el día más importante de tu vida o la identidad visual de tu marca, creamos imágenes que trascienden.
            </p>
          </ScrollAnimator>
        </div>
      </section>

      {/* Eventos */}
      <section className="mx-auto max-w-[90rem] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <ScrollAnimator animation="fadeInUp" className="mx-auto mb-9 max-w-3xl text-center">
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-[0.24em] text-cb-purple dark:text-cb-yellow">
            Eventos
          </span>
          <h2 className="font-arsenica text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Celebraciones inolvidables
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-cb-dark/75 dark:text-cb-white/70">
            Conservamos la emoción y cada detalle de tus momentos más importantes para convertirlos en recuerdos que permanecen.
          </p>
        </ScrollAnimator>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:gap-5 xl:grid-cols-6">
            {eventos.map((categoria, index) => (
              <ScrollAnimator key={categoria.id} animation="fadeInUp" delay={index * 70 + 60}>
              <Link 
                href={`/portafolio/${categoria.slug}`}
                className="group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl bg-cb-navy shadow-lg transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl"
              >
                {/* Imagen de fondo */}
                <Image 
                  src={categoria.dynamicCoverUrl}
                  alt={`Galería de ${categoria.title}`}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                />
                
                {/* Gradiente Protector */}
                <div className="absolute inset-0 bg-gradient-to-t from-cb-navy/95 via-cb-navy/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>
                
                {/* Contenido inferior */}
                <div className="absolute inset-x-0 bottom-0 flex flex-col justify-end p-4 sm:p-5">
                  <h3 className="mb-1 text-lg font-bold text-cb-white drop-shadow-md sm:text-xl">
                    {categoria.title}
                  </h3>
                  <div className="flex items-center gap-2 overflow-hidden">
                    <span className="translate-y-4 text-sm font-medium text-cb-white/80 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:text-cb-yellow group-hover:opacity-100">
                      Explorar historia
                    </span>
                    <span className="-translate-x-3 text-cb-yellow opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                      &rarr;
                    </span>
                  </div>
                </div>
              </Link>
              </ScrollAnimator>
            ))}
        </div>
      </section>

      {/* Marcas y servicios profesionales */}
      <section className="border-y border-cb-purple/15 bg-gradient-to-br from-cb-yellow/10 via-cb-cream to-cb-purple/10 dark:border-cb-yellow/15 dark:from-cb-navy/45 dark:via-cb-dark dark:to-cb-purple/20">
        <div className="mx-auto max-w-[90rem] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <ScrollAnimator animation="fadeInUp" className="mx-auto mb-9 max-w-3xl text-center">
            <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-[0.24em] text-cb-purple dark:text-cb-yellow">
              Marcas y empresas
            </span>
            <h2 className="font-arsenica text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              Marcas con propósito
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-cb-dark/75 dark:text-cb-white/70">
              Creamos imágenes con dirección de arte y una intención clara para que cada negocio conecte, destaque y eleve su presencia.
            </p>
          </ScrollAnimator>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5 lg:gap-5">
            {servicios.map((categoria, index) => (
              <ScrollAnimator key={categoria.id} animation="fadeInUp" delay={index * 70 + 60}>
              <Link 
                href={`/portafolio/${categoria.slug}`}
                className="group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl bg-cb-navy shadow-lg transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl"
              >
                {/* Imagen de fondo */}
                <Image 
                  src={categoria.dynamicCoverUrl}
                  alt={`Galería de ${categoria.title}`}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                />
                
                {/* Gradiente Protector */}
                <div className="absolute inset-0 bg-gradient-to-t from-cb-navy/95 via-cb-navy/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>
                
                {/* Contenido inferior */}
                <div className="absolute inset-x-0 bottom-0 flex flex-col justify-end p-4 sm:p-5">
                  <h3 className="mb-1 text-lg font-bold text-cb-white drop-shadow-md sm:text-xl">
                    {categoria.title}
                  </h3>
                  <div className="flex items-center gap-2 overflow-hidden">
                    <span className="translate-y-4 text-sm font-medium text-cb-white/80 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:text-cb-yellow group-hover:opacity-100">
                      Ver impacto visual
                    </span>
                    <span className="-translate-x-3 text-cb-yellow opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                      &rarr;
                    </span>
                  </div>
                </div>
              </Link>
              </ScrollAnimator>
            ))}
          </div>
        </div>
      </section>

      {/* Video destacado */}
      <section className="bg-cb-white px-4 py-12 dark:bg-cb-dark sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <ScrollAnimator animation="fadeInLeft">
            <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.22em] text-cb-purple dark:text-cb-yellow sm:text-sm">
              Una historia en movimiento
            </span>
            <h2 className="font-arsenica text-3xl font-bold leading-tight text-cb-dark dark:text-cb-white sm:text-4xl">
              Vuelve a sentirlo, no solo a recordarlo
            </h2>
            <p className="mt-4 text-base leading-relaxed text-cb-dark/75 dark:text-cb-white/70">
              Las fotografías guardan instantes; un video te devuelve las voces, las miradas y la emoción de ese día. Creamos una película auténtica de tu evento para que puedas revivirla, compartirla y convertirla en parte de tu historia para siempre.
            </p>
            <p className="mt-4 font-semibold text-cb-purple dark:text-cb-yellow">
              Dale play e imagina cómo se vería tu propia historia.
            </p>
          </ScrollAnimator>

          <ScrollAnimator animation="scaleIn" delay={120}>
            <div className="overflow-hidden rounded-2xl border border-cb-purple/20 bg-cb-navy shadow-[0_20px_45px_rgba(90,31,140,0.2)] dark:border-cb-yellow/20">
              <div className="aspect-video w-full">
                <iframe
                  className="h-full w-full"
                  src="https://www.youtube-nocookie.com/embed/iue7hL5aYQo?rel=0"
                  title="Video del evento de CreatiBros"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>
          </ScrollAnimator>
        </div>
      </section>

      <Contact />
    </main>
  );
}
