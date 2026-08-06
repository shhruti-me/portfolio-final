import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const EASE = [0.76, 0, 0.24, 1] as const;
const SLOW = { duration: 1.4, ease: EASE };
const MED  = { duration: 1.0, ease: EASE };

const PROJECTS = [
  {
    id: 'loom',
    num: '01',
    name: 'LOOM',
    tagline: 'Some conversations shouldn\'t need a meeting.',
    description:
      'A SaaS landing page designed around demonstration instead of explanation. The hero interaction lets users experience asynchronous feedback before reading a single line of product copy.',
    stack: 'Figma · Figma Make · UX Design · Interaction Design',
    link: 'https://www.figma.com/design/x0e3OxNvTs2dcP6I4baIYo/Loom-%7C-Async-Video-Feedback-for-Design-Teams?node-id=0-1&t=OiQgEV91TGDgdHpR-1',
  },
  {
    id: 'membrane',
    num: '02',
    name: 'MEMBRANE',
    tagline: 'Some products are felt before they are understood.',
    description:
      'A brand identity and landing page for a barrier-first skincare line. Designed around restraint, materiality, and the challenge of communicating texture, trust, and efficacy through a purely digital experience.',
    stack: 'Figma · Brand Identity · UX Design · Visual Design',
    link: 'https://www.figma.com/design/YyW1zOir5se83cqoZATWP0/Membrane?node-id=0-1&t=Wt23UK4wI0kQyt4L-1',
  },
  {
    id: 'mira',
    num: '03',
    name: 'MIRA OSEI',
    tagline: 'Motion begins before anything moves.',
    description:
      'A portfolio for a motion designer and art director built around the language of film. Using editorial layouts, frame metaphors, and restrained interaction, the site communicates directorial thinking before a single reel is played.',
    stack: 'Figma · Art Direction · UX Design · Visual Design',
    link: 'https://www.figma.com/design/Xr6Lhws9LlfH1AdbfNdTbM/Mira-Osei-%7C-Motion-Designer---Art-Director-%7C-Portfolio?node-id=0-1&t=m5N97ehFCqIle4cy-1',
  },
  {
    id: 'streamflex',
    num: '04',
    name: 'STREAMFLEX',
    tagline: 'Too much choice can feel like no choice at all.',
    description:
      'A streaming platform concept focused on reducing decision fatigue through personalized onboarding, curated discovery, and a viewing experience designed around momentum rather than endless browsing.',
    stack: 'Figma · UX Design · Product Design · User Flows',
    link: 'https://www.figma.com/design/GFCpbYEBhJS3k3JWdWNH33/StreamFlex?node-id=0-1&t=qTMcj7k1Yief9c2c-1',
  },
];

const inconsolata: React.CSSProperties = {
  fontFamily: "'Inconsolata', monospace",
  fontVariationSettings: '"wdth" 100',
};

export function DesignSection() {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelected((prev) => (prev === id ? null : id));
  };

  return (
    <section id="design" className="relative min-h-screen bg-[#1f1f1f]" style={{ paddingLeft: '96px' }}>
      <div className="px-[40px] pt-[51px] pb-[80px]">

        <p
          className="text-white text-[12px] uppercase mb-[46px]"
          style={{ ...inconsolata, fontWeight: 500 }}
        >
          A RECORD OF THINGS I WANTED TO MAKE FEEL RIGHT.
        </p>

        <div className="w-full">
          <AnimatePresence mode="popLayout">
            {PROJECTS.map((project) => {
              const isSelected = selected === project.id;
              const isOther    = selected !== null && !isSelected;

              return (
                <motion.div
                  key={project.id}
                  layoutId={project.id}
                  layout="position"
                  initial={false}
                  animate={{ opacity: isOther ? 0 : 1, y: isOther ? -6 : 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 1.2, ease: EASE }}
                  style={{ display: isOther ? 'none' : 'block' }}
                >
                  <div className="relative py-[10px] border-b border-[#ccc]">
                    <div className="flex items-center justify-between w-full whitespace-nowrap">
                      <button
                        onClick={() => handleSelect(project.id)}
                        className="text-left flex-1 min-w-0"
                      >
                        <p
                          className="text-white font-bold leading-none"
                          style={{
                            fontFamily: "'Space Grotesk', sans-serif",
                            fontSize: 'clamp(48px, 7vw, 100px)',
                          }}
                        >
                          {project.num}/ {project.name}
                        </p>
                      </button>
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white text-[12px] shrink-0 ml-8 hover:opacity-70 transition-opacity"
                        style={{ ...inconsolata, fontWeight: 500 }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        View Prototype →
                      </a>
                    </div>
                  </div>

                  <AnimatePresence>
                    {isSelected && (
                      <motion.div
                        key="details"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.0, ease: EASE, delay: 0.3 }}
                      >
                        <motion.p
                          className="mt-[10px] text-[#ccc] text-[12px] uppercase"
                          style={{ ...inconsolata, fontWeight: 500 }}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ ...MED, delay: 0.6 }}
                        >
                          {project.tagline}
                        </motion.p>

                        <motion.div
                          className="border-b border-[#ccc] mt-[10px]"
                          initial={{ scaleX: 0, originX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: 1.0, ease: EASE, delay: 0.9 }}
                        />

                        <motion.div
                          className="flex justify-between mt-[40px] gap-[40px]"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ ...SLOW, delay: 1.2 }}
                        >
                          <p
                            className="text-white text-[12px] text-justify max-w-[500px] leading-relaxed"
                            style={{ ...inconsolata, fontWeight: 500 }}
                          >
                            {project.description}
                          </p>
                          <p
                            className="text-[#ccc] text-[12px] whitespace-nowrap shrink-0"
                            style={{ ...inconsolata, fontWeight: 500 }}
                          >
                            {project.stack}
                          </p>
                        </motion.div>

                        <motion.div
                          className="mt-[40px] w-full h-[300px] bg-[rgba(161,161,161,0.47)]"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 1.4, ease: EASE, delay: 1.8 }}
                        />

                        <motion.div
                          className="mt-[24px] flex items-center gap-[32px]"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ ...MED, delay: 2.4 }}
                        >
                          <button
                            onClick={() => setSelected(null)}
                            className="text-[#ccc] text-[12px] uppercase"
                            style={{ ...inconsolata, fontWeight: 500 }}
                          >
                            ← Back to index
                          </button>
                          <a
                            href={project.link}
                            className="text-white text-[12px] uppercase"
                            style={{ ...inconsolata, fontWeight: 500 }}
                            onClick={(e) => e.stopPropagation()}
                          >
                            View Case Study →
                          </a>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
