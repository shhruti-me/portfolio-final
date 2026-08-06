import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { AboutHorizontalScroll } from './components/AboutHorizontalScroll';
import { CustomCursor } from './components/CustomCursor';
import { TechSection } from './components/TechSection';
import { DesignSection } from './components/DesignSection';
import { ContactSection } from './components/ContactSection';
import imgAntlers from '../imports/MacBookPro161-1/af51528dae353383a00152e711044d6bfdc540c7.png';
import imgHeart from '../imports/MacBookPro161-1/997a80a708bf8a1ce566f731940567a6202ae449.png';
import imgPomegranate from '../imports/MacBookPro161-1/9f0e1e5784074bfd066164db142c86fddab0968d.png';
import imgSkull from '../imports/MacBookPro161-1/0c899ee83fefe39c11be35230d7584da217f716a.png';
import imgKnife from '../imports/MacBookPro161-1/d25cc12c24eeac72173a5d099a49fbdb5cc8aed5.png';
import imgTeacup from '../imports/MacBookPro161-1/56376496d10c9318ba490e9f3057eed82dbf4f13.png';

const NAV_ITEMS = [
  { label: 'about',   height: 47, id: 'about' },
  { label: 'tech',    height: 36, id: 'tech' },
  { label: 'design',  height: 53, id: 'design' },
  { label: 'contact', height: 62, id: 'contact' },
];

const RESUME_ITEMS = [
  { label: 'Technical Resume', href: '#' },
  { label: 'Design Resume',    href: '#' },
];

const inconsolata: React.CSSProperties = {
  fontFamily: "'Inconsolata', monospace",
  fontVariationSettings: '"wdth" 100',
  fontWeight: 500,
};

const EASE = [0.76, 0, 0.24, 1] as const;

function Sidebar({ activeSection }: { activeSection: string }) {
  const [resumeOpen, setResumeOpen] = useState(false);
  const resumeRef = useRef<HTMLDivElement>(null);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  // Close on outside click
  useEffect(() => {
    if (!resumeOpen) return;
    const handler = (e: MouseEvent) => {
      if (resumeRef.current && !resumeRef.current.contains(e.target as Node)) {
        setResumeOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [resumeOpen]);

  return (
    <div className="fixed left-0 top-0 h-screen border-[#ccc] border-r border-solid w-[96px] z-50 bg-[#1f1f1f]">
      <p className="[word-break:break-word] absolute font-['Space_Grotesk:Bold',sans-serif] font-bold leading-[normal] left-[calc(50%-13.5px)] text-[32px] text-white top-[30px] whitespace-nowrap">
        S.
      </p>
      <div className="-translate-x-1/2 absolute flex flex-col gap-[53px] items-center justify-center left-1/2 top-[149px] w-[95px]">
        {NAV_ITEMS.map(({ label, height, id }) => {
          const active = activeSection === id;
          return (
            <button key={id} onClick={() => scrollTo(id)} className="relative shrink-0 w-full">
              {active && <div className="absolute left-0 top-0 h-full w-[3px] bg-white" />}
              <div className="flex items-center justify-center px-[37px]">
                <div className="flex items-center justify-center shrink-0 w-[20px]" style={{ height }}>
                  <div className="-rotate-90 flex-none">
                    <p
                      className="[word-break:break-word] font-['Space_Grotesk:Bold',sans-serif] font-bold leading-[normal] text-[16px] whitespace-nowrap transition-colors duration-300"
                      style={{ color: active ? '#fff' : 'rgba(255,255,255,0.45)' }}
                    >
                      {label}
                    </p>
                  </div>
                </div>
              </div>
            </button>
          );
        })}

        {/* Resume — toggles dropdown */}
        <div ref={resumeRef} className="relative shrink-0 w-full">
          <button
            onClick={() => setResumeOpen((o) => !o)}
            className="relative shrink-0 w-full"
          >
            {resumeOpen && <div className="absolute left-0 top-0 h-full w-[3px] bg-white" />}
            <div className="flex items-center justify-center px-[37px]">
              <div className="flex items-center justify-center shrink-0 w-[20px]" style={{ height: 57 }}>
                <div className="-rotate-90 flex-none">
                  <p
                    className="[word-break:break-word] font-['Space_Grotesk:Bold',sans-serif] font-bold leading-[normal] text-[16px] whitespace-nowrap transition-colors duration-300"
                    style={{ color: resumeOpen ? '#fff' : 'rgba(255,255,255,0.45)' }}
                  >
                    resume
                  </p>
                </div>
              </div>
            </div>
          </button>

          {/* Slide-out dropdown panel */}
          <AnimatePresence>
            {resumeOpen && (
              <motion.div
                initial={{ x: -12, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -12, opacity: 0 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="absolute top-0 left-[96px] bg-[#1f1f1f] border border-[#ccc] border-solid flex flex-col py-[24px] px-[28px] gap-[24px] whitespace-nowrap"
                style={{ minWidth: '200px' }}
              >
                {RESUME_ITEMS.map(({ label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white text-[12px] uppercase hover:opacity-60 transition-opacity"
                    style={inconsolata}
                    onClick={() => setResumeOpen(false)}
                  >
                    {label} →
                  </a>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollY } = useScroll();
  const [bounds, setBounds] = useState({ top: 0, height: 1 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      setBounds({ top: rect.top + window.scrollY, height: el.offsetHeight });
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const scrollYProgress = useTransform(
    scrollY,
    [bounds.top, bounds.top + bounds.height],
    [0, 1]
  );

  const frameX = useTransform(scrollYProgress, [0, 0.55, 1], [0, -1400, -1400]);

  // Clip + fade carousel out between 55–72%; text then lingers alone until section ends
  const carouselOpacity = useTransform(scrollYProgress, [0.55, 0.72], [1, 0]);
  const clipNum = useTransform(scrollYProgress, [0.55, 0.72], [100, 0]);
  const clipPath = useTransform(clipNum, (v) => `inset(0 ${100 - v}% 0 0)`);

  return (
    <div ref={containerRef} style={{ position: 'relative' }} className="h-[450vh]">
      <div className="sticky top-0 h-screen overflow-hidden bg-[#1f1f1f]">
        {/* Carousel — vertically centred, 80vh tall, full width after sidebar */}
        {/* Column layout (4vh gap): [heart+skull 37vh] [antlers 53vh] [pomegranate 80vh] [knife+teacup 37vh] */}
        {/* Positions: 0 | 41vh | 98vh | 182vh  — total inner width ~219vh */}
        <motion.div
          className="absolute overflow-x-clip overflow-y-clip"
          style={{
            left: '96px',
            top: '10vh',
            width: 'calc(100vw - 96px)',
            height: '80vh',
            opacity: carouselOpacity,
            clipPath,
            backgroundColor: '#1f1f1f',
          }}
        >
          <motion.div
            className="absolute left-0 top-0"
            style={{ x: frameX, width: '220vh', height: '80vh', backgroundColor: '#1f1f1f' }}
          >
            {/* heart — top-left square */}
            <div className="absolute mix-blend-luminosity top-0" style={{ left: 0, width: '37vh', height: '37vh' }}>
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHeart} />
            </div>
            {/* skull — bottom-left square */}
            <div className="absolute mix-blend-luminosity" style={{ left: 0, top: '43vh', width: '37vh', height: '37vh' }}>
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgSkull} />
            </div>
            {/* antlers — tall rectangle */}
            <div className="absolute mix-blend-luminosity top-0" style={{ left: '41vh', width: '53vh', height: '80vh' }}>
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgAntlers} />
              </div>
            </div>
            {/* pomegranate — large square */}
            <div className="absolute mix-blend-luminosity top-0" style={{ left: '98vh', width: '80vh', height: '80vh' }}>
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPomegranate} />
            </div>
            {/* knife — top-right square */}
            <div className="absolute mix-blend-luminosity top-0" style={{ left: '182vh', width: '37vh', height: '37vh' }}>
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgKnife} />
            </div>
            {/* teacup — bottom-right square */}
            <div className="absolute mix-blend-luminosity" style={{ left: '182vh', top: '43vh', width: '37vh', height: '37vh' }}>
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgTeacup} />
            </div>
          </motion.div>
        </motion.div>

        {/* Headline — fluid scaling from Figma 1920px canvas */}
        <div
          className="absolute mix-blend-exclusion pointer-events-none"
          style={{
            left: 'calc(96px + 2vw)',
            top: '50%',
            transform: 'translateY(-50%)',
            width: '80vw',
          }}
        >
          <div
            className="[word-break:break-word] font-['Space_Grotesk:Bold',sans-serif] font-bold mix-blend-exclusion text-white uppercase"
            style={{ fontSize: 'clamp(64px, 7.5vw, 110px)', lineHeight: 1.05 }}
          >
            <p className="px-[10px] py-[0px] px-[10px] py-[0px] px-[20px] py-[0px]">You entered the foyer of my mind and stumbled down the hall of my beginnings.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function AboutSection() {
  return (
    <section id="about" className="relative bg-[#1f1f1f]">
      <AboutHorizontalScroll />
    </section>
  );
}

const SECTION_IDS = ['about', 'tech', 'design', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { threshold: 0.3 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <>
      {/* Mobile fallback */}
      <div
        className="md:hidden fixed inset-0 bg-[#1f1f1f] flex items-center justify-center z-[9999]"
      >
        <p
          style={{
            fontFamily: "'Inconsolata', monospace",
            fontVariationSettings: '"wdth" 100',
            fontWeight: 500,
            fontSize: '20px',
            color: '#cccccc',
            textTransform: 'uppercase',
          }}
        >
          This looks better in desktop mode
        </p>
      </div>

      {/* Desktop app */}
      <div className="hidden md:block bg-[#1f1f1f] min-h-screen cursor-none">
        <CustomCursor />
        <Sidebar activeSection={activeSection} />
        <HeroSection />
        <AboutSection />
        <TechSection />
        <DesignSection />
        <ContactSection />
      </div>
    </>
  );
}
