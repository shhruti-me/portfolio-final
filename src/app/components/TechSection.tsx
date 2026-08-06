import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const EASE = [0.76, 0, 0.24, 1] as const; // deep cinematic ease-in-out
const SLOW = { duration: 1.4, ease: EASE };
const MED  = { duration: 1.0, ease: EASE };

const PROJECTS = [
  {
    id: 'agentx',
    num: '01',
    name: 'AGENTX',
    tagline: 'Some tasks require more than instructions.',
    description:
      'Given a goal, AGENTX plans, acts, verifies, and adapts. It navigates websites through a real browser, learns from past failures, and improves its approach over time through memory and self-correction.',
    stack: 'Python · FastAPI · Playwright · SQLite · LLM APIs',
    github: 'https://github.com/shhruti-me/agentx',
  },
  {
    id: 'authx',
    num: '02',
    name: 'AUTHX',
    tagline: 'Trust is easy to lose. Difficult to verify.',
    description:
      'AuthX is a multi-layered content authentication system that combines computer vision, forensic analysis, and blockchain verification to detect manipulation, identify ownership, and evaluate digital authenticity across media.',
    stack: 'OpenCV · Python · Blockchain · Computer Vision · Image Forensics',
    github: 'https://github.com/shhruti-me/authx',
  },
  {
    id: 'crisisnet',
    num: '03',
    name: 'CRISISNET',
    tagline: 'The first signal is often buried in the noise.',
    description:
      'CRISISNET turns unstructured news and public reports into actionable disaster intelligence. It extracts events, identifies locations, estimates severity, and connects related incidents to surface emerging crises in real time.',
    stack: 'Python · FastAPI · SQLite · spaCy · HuggingFace · GeoPy',
    github: 'https://github.com/shhruti-me/crisisnet',
  },
  {
    id: 'plotlines',
    num: '04',
    name: 'PLOTLINES',
    tagline: 'Taste is rarely random.',
    description:
      'PlotLines is a graph-based recommendation system that uncovers connections between films, themes, genres, and audience preferences. By combining Neo4j graph traversal with natural language understanding, it generates recommendations that are both personalized and explainable.',
    stack: 'Neo4j · Python · NLP · FastAPI · Graph Algorithms',
    github: 'https://github.com/shhruti-me/plotlines',
  },
];

const inconsolata: React.CSSProperties = {
  fontFamily: "'Inconsolata', monospace",
  fontVariationSettings: '"wdth" 100',
};

export function TechSection() {
  const [selected, setSelected] = useState<string | null>(null);

  const selectedProject = PROJECTS.find((p) => p.id === selected);

  const handleSelect = (id: string) => {
    if (selected === id) setSelected(null);
    else setSelected(id);
  };

  return (
    <section id="tech" className="relative min-h-screen bg-[#1f1f1f]" style={{ paddingLeft: '96px' }}>
      <div className="px-[40px] pt-[51px] pb-[80px]">

        {/* Caption */}
        <p
          className="text-white text-[12px] uppercase mb-[46px]"
          style={{ ...inconsolata, fontWeight: 500 }}
        >
          A RECORD OF THINGS I WANTED TO UNDERSTAND.
        </p>

        {/* Project list */}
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
                  {/* Row */}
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
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white text-[12px] shrink-0 ml-8 hover:opacity-70 transition-opacity"
                        style={{ ...inconsolata, fontWeight: 500 }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        View on GitHub →
                      </a>
                    </div>
                  </div>

                  {/* Expanded details — only for selected */}
                  <AnimatePresence>
                    {isSelected && (
                      <motion.div
                        key="details"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.0, ease: EASE, delay: 0.3 }}
                      >
                        {/* Tagline */}
                        <motion.p
                          className="mt-[10px] text-[#ccc] text-[12px] uppercase"
                          style={{ ...inconsolata, fontWeight: 500 }}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ ...MED, delay: 0.6 }}
                        >
                          {project.tagline}
                        </motion.p>

                        {/* Divider */}
                        <motion.div
                          className="border-b border-[#ccc] mt-[10px]"
                          initial={{ scaleX: 0, originX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: 1.0, ease: EASE, delay: 0.9 }}
                        />

                        {/* Description + stack */}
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

                        {/* Preview image placeholder */}
                        <motion.div
                          className="mt-[40px] w-full h-[300px] bg-[rgba(161,161,161,0.47)]"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 1.4, ease: EASE, delay: 1.8 }}
                        />

                        {/* Back link */}
                        <motion.button
                          onClick={() => setSelected(null)}
                          className="mt-[24px] text-[#ccc] text-[12px] uppercase"
                          style={{ ...inconsolata, fontWeight: 500 }}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ ...MED, delay: 2.4 }}
                        >
                          ← Back to index
                        </motion.button>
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
