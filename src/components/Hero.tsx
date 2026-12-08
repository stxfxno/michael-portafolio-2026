import { ArrowDown, Download } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Hero = () => {
  const { language } = useLanguage();
  const es = language === 'es';

  return (
    <section id="home" className="relative min-h-screen pt-24 pb-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex gap-4 lg:gap-10 min-h-[calc(100vh-8.5rem)]">
        {/* "PORTAFOLIO" vertical */}
        <div className="hidden md:flex items-end">
          <span
            className="vertical font-display uppercase text-violet leading-[0.8] text-[clamp(6rem,13vh,10rem)] select-none fade-up"
            style={{ animationDelay: '0.2s' }}
          >
            {es ? 'Portafolio' : 'Portfolio'}
          </span>
        </div>

        <div className="relative flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Texto principal */}
          <div className="lg:col-span-7 relative z-10">
            <p className="tag text-paper/60 mb-6 fade-up">
              {es ? 'Desarrollo web & móvil — Lima, Perú' : 'Web & mobile development — Lima, Peru'}
            </p>

            <h1 className="font-display uppercase leading-[0.86] text-[19vw] sm:text-[16vw] lg:text-[7.6rem] xl:text-[8.6rem]">
              <span className="rise"><span style={{ animationDelay: '0.1s' }}>Michael</span></span>
              <span className="rise"><span style={{ animationDelay: '0.25s' }} className="outline-text">Carmelino</span></span>
            </h1>

            <div className="relative mt-4 mb-8 fade-up" style={{ animationDelay: '0.5s' }}>
              <p className="font-serif italic text-5xl sm:text-6xl text-paper leading-none">
                Dueñas<span className="text-violet">.</span>
              </p>
              <p className="font-wide text-[0.95rem] sm:text-2xl uppercase mt-3">
                <span className="hl">{es ? 'Ingeniero de Software' : 'Software Engineer'}</span>
              </p>
            </div>

            <p className="max-w-md text-lg text-paper/75 leading-relaxed mb-10 fade-up" style={{ animationDelay: '0.65s' }}>
              {es
                ? 'Ingeniero de software de la UPC. Diseño y construyo productos digitales con carácter: limpios, rápidos y con un toque personal.'
                : 'Software engineer from UPC. I design and build digital products with character: clean, fast and with a personal touch.'}
            </p>

            <div className="flex flex-wrap gap-4 fade-up" style={{ animationDelay: '0.8s' }}>
              <a href="#projects" className="btn-ink">
                {es ? 'Ver trabajos' : 'See work'} <ArrowDown size={14} />
              </a>
              <a
                href={es ? '/cv/Michael-Carmelino-CV-2026-ES.pdf' : '/cv/Michael-Carmelino-CV-2026-EN.pdf'}
                download
                className="btn-line"
              >
                {es ? 'Descargar CV' : 'Download CV'} <Download size={14} />
              </a>
              <a href="mailto:carmelino0213@gmail.com" className="btn-line">
                carmelino0213@gmail.com
              </a>
            </div>
          </div>

          {/* Collage de fotos */}
          <div className="lg:col-span-5 relative h-[420px] sm:h-[520px] lg:h-[620px] fade-up" style={{ animationDelay: '0.4s' }}>
            {/* Imagen principal */}
            <div className="group absolute right-0 top-0 w-[80%] h-[94%] overflow-hidden border border-paper/20 ">
              <img
                src="/images/hero.webp"
                alt={es ? 'Michael programando de noche frente a la ciudad' : 'Michael coding at night in front of the city'}
                className="w-full h-full object-cover object-[45%_60%] brightness-125 contrast-110 transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            {/* Sticker morado con el número de proyectos */}
            <a
              href="#projects"
              className="absolute left-0 top-[12%] w-[34%] aspect-square bg-violet text-ink p-3 sm:p-4 flex flex-col justify-between z-10"
            >
              <span className="tag">N° 01</span>
              <span className="font-display text-6xl sm:text-7xl leading-none">+15</span>
              <span className="tag leading-tight">{es ? 'Proyectos entregados' : 'Projects shipped'}</span>
            </a>
            <span className="absolute left-0 bottom-3 tag bg-paper text-ink px-2 py-1 z-20">
              ★ {es ? 'Disponible' : 'Available'}
            </span>
          </div>
        </div>
      </div>

      {/* Pie del hero, como en una portada */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 mt-6 flex items-center justify-between gap-6 border-t border-paper/20 pt-4">
        <span className="tag text-paper/60">{es ? 'Trabajos seleccionados' : 'Selected works'}</span>
        <span className="hidden sm:block h-px flex-1 max-w-xs bg-paper/20" />
        <span className="tag text-paper/60">2022 — 2026</span>
      </div>
    </section>
  );
};

export default Hero;
