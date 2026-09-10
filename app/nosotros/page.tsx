import Image from "next/image";
import { Contact } from "@/components/Contact";
import { Values } from "@/components/Values";
import { Camera, Mountain } from "lucide-react";
import { buildImageUrl } from "@/lib/cloudinary";
import { ScrollAnimator } from "@/components/ScrollAnimator";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Agencia creativa en Pereira: conoce a CreatiBros",
  description:
    "Conoce al equipo de CreatiBros, agencia creativa de Pereira especializada en fotografía, producción audiovisual y estrategias digitales con propósito.",
  path: "/nosotros",
  keywords: ["agencia creativa Pereira", "fotógrafos Eje Cafetero", "productora audiovisual Pereira", "CreatiBros"],
});

export default function NosotrosPage() {
  const nosotrosHeroBg = buildImageUrl("", "hero-nosotros.jpg");

  return (
    <main className="min-h-screen pb-0 bg-cb-white dark:bg-cb-dark text-cb-dark dark:text-cb-white transition-colors duration-300">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-cb-white/10 min-h-[calc(100svh-80px)] flex items-center">
        <div className="absolute inset-0 z-0">
          <Image
            src={nosotrosHeroBg}
            alt="Equipo Creatibros"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-cb-dark/75" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-20 lg:py-28 text-center text-cb-white">
          <ScrollAnimator animation="fadeInUp" className="max-w-4xl mx-auto">
          <p className="text-cb-yellow font-semibold tracking-[0.2em] uppercase text-sm mb-6 flex items-center justify-center gap-4">
            <span className="w-12 h-px bg-cb-yellow"></span>
            Nuestra Historia
            <span className="w-12 h-px bg-cb-yellow"></span>
          </p>
          <h1 className="font-arsenica text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-8">
            Más que capturar imágenes, <br className="hidden md:block" />
            <span className="text-cb-yellow italic">construimos legados.</span>
          </h1>
          <p className="text-xl md:text-2xl text-cb-white/90 leading-relaxed max-w-2xl mx-auto">
            Fundamos Creatibros con la visión de fusionar el arte audiovisual con el mundo digital y los grandes momentos.
          </p>
          </ScrollAnimator>
        </div>
      </section>

      {/* Propósito */}
      <section className="bg-gradient-to-br from-cb-cream via-cb-white to-cb-yellow/15 dark:from-cb-dark dark:via-[#21102f] dark:to-cb-navy/60 text-cb-dark dark:text-cb-white py-20 lg:py-24 px-4 sm:px-6 lg:px-8 border-y border-cb-purple/15 dark:border-cb-yellow/10 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <ScrollAnimator animation="fadeInLeft">
            <div>
              <h2 className="font-arsenica text-4xl lg:text-5xl font-bold mb-6 text-cb-dark dark:text-cb-white">
                Nuestro <span className="text-cb-purple dark:text-cb-yellow italic">Propósito</span>
              </h2>
              <p className="text-lg text-cb-dark/75 dark:text-cb-white/80 mb-6 leading-relaxed">
                Nos enfocamos no solo en documentar de forma espectacular tus eventos más preciados, 
                sino en ser aliados estratégicos para las marcas del <strong>Eje Cafetero</strong>.
              </p>
              <p className="text-lg text-cb-dark/75 dark:text-cb-white/80 mb-8 leading-relaxed">
                A través del uso creativo del marketing digital, la fotografía de alto nivel y la producción de video, ayudamos a los emprendedores y empresas a destacar, conectar con su audiencia y crecer en un mercado cada vez más competitivo.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mt-10">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-cb-purple/10 dark:bg-cb-yellow/15 rounded-xl text-cb-purple dark:text-cb-yellow border border-cb-purple/10 dark:border-cb-yellow/20">
                    <Camera className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-cb-dark dark:text-cb-white">Eventos</h4>
                    <p className="text-sm text-cb-dark/60 dark:text-cb-white/65 mt-1">Memorias imborrables</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-cb-purple/10 dark:bg-cb-yellow/15 rounded-xl text-cb-purple dark:text-cb-yellow border border-cb-purple/10 dark:border-cb-yellow/20">
                    <Mountain className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-cb-dark dark:text-cb-white">Eje Cafetero</h4>
                    <p className="text-sm text-cb-dark/60 dark:text-cb-white/65 mt-1">Impulso local</p>
                  </div>
                </div>
              </div>
            </div>
            </ScrollAnimator>
            
            <ScrollAnimator animation="fadeInRight" delay={120} className="relative aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-[0_22px_60px_rgba(90,31,140,0.18)] dark:shadow-[0_24px_70px_rgba(0,0,0,0.4)] border border-cb-purple/15 dark:border-cb-yellow/15 group">
               {/* Imagen representativa del eje cafetero o trabajando. Reemplazar cuando se tenga fotos reales. */}
               <Image 
                src={buildImageUrl("", "proposito1.png", 1788973355)}
                alt="Creatibros trabajando en el Eje Cafetero"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cb-dark/90 via-cb-purple/25 to-transparent"></div>
              <div className="absolute bottom-8 left-8 right-8">
                <p className="text-2xl font-arsenica font-bold text-white mb-2">Creatividad y Estrategia</p>
                <p className="text-cb-yellow font-medium">De la visión a la realidad.</p>
              </div>
            </ScrollAnimator>
          </div>
        </div>
      </section>

      {/* Equipo */}
      <section className="py-14 lg:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <ScrollAnimator animation="fadeInUp" className="text-center mb-10 lg:mb-12">
          <h2 className="font-arsenica text-3xl lg:text-4xl font-bold mb-3">Conoce al Equipo</h2>
          <div className="w-24 h-1 bg-cb-purple mx-auto rounded-full"></div>
        </ScrollAnimator>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 items-start">
          {/* Juan Andrés Arias */}
          <ScrollAnimator animation="fadeInLeft" delay={80}><div className="group flex flex-col items-center text-center">
            <div className="relative w-40 h-40 lg:w-44 lg:h-44 mb-5 rounded-full overflow-hidden shadow-xl border-4 border-cb-white dark:border-cb-dark transition-transform duration-500 group-hover:scale-105">
              <Image 
                src={buildImageUrl("", "juan.jpg")}
                alt="Juan Andrés Arias"
                fill
                className="object-cover"
              />
            </div>
            <h3 className="font-arsenica text-xl lg:text-2xl font-bold mb-2">Juan Andrés Arias</h3>
            <p className="text-cb-purple dark:text-cb-yellow font-medium mb-3 uppercase tracking-wider text-xs">
              Fotógrafo / Ingeniero de Sistemas
            </p>
            <p className="text-cb-dark/75 dark:text-cb-white/75 leading-relaxed max-w-sm text-sm">
              Con más de <strong>6 años de experiencia</strong> en el cubrimiento de eventos y 2 años como realizador audiovisual. Su perfil técnico como <strong>Ingeniero de Sistemas y Computación</strong> le permite integrar tecnología y eficiencia en estrategias de marketing digital de alto impacto.
            </p>
          </div></ScrollAnimator>

          {/* Andrés Camilo Trochez */}
          <ScrollAnimator animation="fadeInRight" delay={150}><div className="group flex flex-col items-center text-center">
            <div className="relative w-40 h-40 lg:w-44 lg:h-44 mb-5 rounded-full overflow-hidden shadow-xl border-4 border-cb-white dark:border-cb-dark transition-transform duration-500 group-hover:scale-105">
              <Image 
                src={buildImageUrl("", "camilo1.jpg")}
                alt="Andrés Camilo Trochez"
                fill
                className="object-cover"
              />
            </div>
            <h3 className="font-arsenica text-xl lg:text-2xl font-bold mb-2">Andrés Camilo Trochez</h3>
            <p className="text-cb-purple dark:text-cb-yellow font-medium mb-3 uppercase tracking-wider text-xs">
              Fotógrafo / Realizador Audiovisual
            </p>
            <p className="text-cb-dark/75 dark:text-cb-white/75 leading-relaxed max-w-sm text-sm">
              Con <strong>más de 5 años de experiencia</strong> en el sector de la recreación, aporta un enfoque creativo y dinámico para dar solución a necesidades logísticas, desarrollando propuestas innovadoras que conectan de manera efectiva con cada proyecto y su público.
            </p>
          </div></ScrollAnimator>

          {/* Tania Camila Arango */}
          <ScrollAnimator animation="fadeInUp" delay={220}><div className="group flex flex-col items-center text-center">
            <div className="relative w-40 h-40 lg:w-44 lg:h-44 mb-5 rounded-full overflow-hidden shadow-xl border-4 border-cb-white dark:border-cb-dark transition-transform duration-500 group-hover:scale-105">
              <Image 
                src={buildImageUrl("", "tania.png", 1788977031)}
                alt="Tania Camila Arango"
                fill
                className="object-cover"
              />
            </div>
            <h3 className="font-arsenica text-xl lg:text-2xl font-bold mb-2">Tania Camila Arango</h3>
            <p className="text-cb-purple dark:text-cb-yellow font-medium mb-3 uppercase tracking-wider text-xs">
              Directora Creativa | Estratega Digital
            </p>
            <p className="text-cb-dark/75 dark:text-cb-white/75 leading-relaxed max-w-sm text-sm">
              Con 4 años de experiencia creando estrategias, contenido y marcas que conectan. Me gusta convertir ideas en conceptos que se sienten, se entienden y generan conversación. Combino estrategia, creatividad y una mirada muy humana y sensible para construir proyectos digitales con propósito y personalidad.
            </p>
          </div></ScrollAnimator>

          {/* Juan José Torres */}
          <ScrollAnimator animation="fadeInRight" delay={290}><div className="group flex flex-col items-center text-center">
            <div className="relative w-40 h-40 lg:w-44 lg:h-44 mb-5 rounded-full overflow-hidden shadow-xl border-4 border-cb-white dark:border-cb-dark bg-gradient-to-br from-cb-purple to-cb-navy flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
              <span className="font-arsenica text-5xl font-bold text-cb-yellow" aria-hidden="true">JJ</span>
              <span className="sr-only">Fotografía pendiente de Juan José Torres</span>
            </div>
            <h3 className="font-arsenica text-xl lg:text-2xl font-bold mb-2">Juan José Torres</h3>
            <p className="text-cb-purple dark:text-cb-yellow font-medium mb-3 uppercase tracking-wider text-xs">
              Equipo Creativo
            </p>
            <p className="text-cb-dark/75 dark:text-cb-white/75 leading-relaxed max-w-sm text-sm">
              Forma parte del equipo CreatiBros, aportando ideas, compromiso y una mirada colaborativa al desarrollo de proyectos y experiencias para nuestros clientes.
            </p>
          </div></ScrollAnimator>
        </div>
      </section>

      {/* Valores */}
      <Values showButtons={false} />

      {/* CTA final */}
      <Contact />
    </main>
  );
}
