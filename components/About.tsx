import Image from "next/image";
import Link from "next/link";
import { buildImageUrl } from "@/lib/cloudinary";
import { ScrollAnimator } from "./ScrollAnimator";

export function About() {
  return (
    <section id="quienes-somos" className="py-14 lg:py-16 bg-cb-white dark:bg-cb-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-14">
          
          {/* Imagen de equipo */}
          <ScrollAnimator animation="fadeInLeft" className="w-full lg:w-1/2">
            <div className="relative aspect-[4/3] max-w-sm lg:max-w-md mx-auto">
              {/* Elementos decorativos */}
              <div className="absolute -inset-4 bg-cb-yellow/70 dark:bg-cb-yellow/35 rounded-3xl -rotate-6 transform origin-bottom-left transition-transform hover:rotate-0 duration-500"></div>
              <div className="absolute inset-0 overflow-hidden rounded-2xl bg-cb-lavender-light">
                <Image
                  src={buildImageUrl("", "foto-nosotros-2026.jpg", 1788970067)}
                  alt="Equipo de Creatibros"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
            
            {/* Badge flotante */}
            <div className="absolute bottom-6 right-2 lg:-right-4 bg-cb-white dark:bg-cb-dark/90 p-3 lg:p-4 rounded-xl shadow-xl border border-cb-lavender-light/30 dark:border-cb-white/10 backdrop-blur-sm">
              <div className="flex items-center gap-4">
                <div className="text-3xl font-black text-cb-purple">+2</div>
                <div className="text-sm font-medium text-cb-dark dark:text-cb-white leading-tight">
                  Años de <br/>
                  Experiencia
                </div>
              </div>
            </div>
          </ScrollAnimator>

          {/* Contenido */}
          <ScrollAnimator animation="fadeInRight" className="w-full lg:w-1/2">
            <ScrollAnimator animation="fadeInUp">
              <span className="text-cb-purple font-semibold tracking-wider uppercase text-sm">
                Nuestra Historia
              </span>
            </ScrollAnimator>
            <ScrollAnimator animation="fadeInUp" delay={100}>
              <h2 className="font-arsenica text-3xl md:text-4xl lg:text-[2.65rem] font-bold text-cb-dark dark:text-cb-white mt-3 mb-4 leading-tight">
                Más que una agencia, somos Creatibros
              </h2>
            </ScrollAnimator>
            
            <ScrollAnimator animation="fadeInUp" delay={180}>
              <div className="space-y-3 text-base lg:text-[1.05rem] leading-relaxed text-cb-dark dark:text-cb-white/80">
                <p>
                  Nacimos de la pasión compartida por contar historias visuales que emocionen. Somos un equipo de profesionales creativos dedicados a transformar momentos fugaces en recuerdos eternos.
                </p>
                <p>
                  Durante más de 2 años, hemos acompañado a parejas, familias, marcas y emprendedores, ofreciendo una mirada fresca y profesional que se adapta a las necesidades únicas de cada proyecto.
                </p>
              </div>
            </ScrollAnimator>

            <div className="mt-7 grid sm:grid-cols-2 gap-5">
              <ScrollAnimator animation="fadeInLeft" delay={220}>
                <div className="border-l-2 border-cb-purple pl-4">
                  <h4 className="font-arsenica text-lg font-bold text-cb-dark dark:text-cb-white mb-1">Visión Creativa</h4>
                  <p className="text-sm leading-relaxed text-cb-dark/90 dark:text-cb-white/70">
                    Enfocados en el detalle, la luz y las emociones reales por encima de las poses forzadas.
                  </p>
                </div>
              </ScrollAnimator>
              <ScrollAnimator animation="fadeInRight" delay={300}>
                <div className="border-l-4 border-cb-yellow pl-4">
                  <h4 className="font-arsenica text-lg font-bold text-cb-dark dark:text-cb-white mb-1">Nuestro Compromiso</h4>
                  <p className="text-sm leading-relaxed text-cb-dark/90 dark:text-cb-white/70">
                    Calidad excepcional, entrega a tiempo y una experiencia cercana y humana.
                  </p>
                </div>
              </ScrollAnimator>
            </div>

            {/* Botón Leer Más */}
            <ScrollAnimator animation="fadeInUp" delay={380} className="mt-7">
              <Link 
                href="/nosotros" 
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-cb-yellow hover:bg-cb-purple text-cb-dark hover:text-cb-white rounded-full font-semibold transition-colors duration-300 shadow-lg"
              >
                Conoce más de nosotros
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </ScrollAnimator>
          </ScrollAnimator>

        </div>
      </div>
    </section>
  );
}
