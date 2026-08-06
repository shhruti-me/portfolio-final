import { SkullReveal } from './SkullReveal';

const rows = [
  {
    label: '01 / me',
    lines: ["I'm Shruti, A designer and developer interested in thoughtful digital experiences. Currently exploring generative AI, design systems, and creative technology."],
  },
  {
    label: '02 / vibe',
    lines: ['Usually working with music in the background, and a notebook full of ideas.'],
  },
  {
    label: '03 / balance',
    lines: [
      'Design helps me think about people.',
      'Development helps me think about systems.',
      'The most interesting projects are usually the ones that need both.',
    ],
  },
];

export function AboutHorizontalScroll() {
  return (
    <div className="h-screen bg-[#1f1f1f] flex items-center" style={{ paddingLeft: '96px' }}>
      <div
        className="flex items-center gap-[3vw] h-full w-full min-w-0"
        style={{ paddingLeft: '3vw', paddingRight: '4vw' }}
      >
        {/* Skull with stag-head hover reveal */}
        <div className="shrink-0 self-center" data-cursor-grow>
          <SkullReveal width="22vw" height="23.5vw" />
        </div>

        {/* Numbered rows */}
        <div className="flex flex-col justify-center gap-[clamp(32px,7vh,118px)] flex-1 min-w-0">
          {rows.map((row) => (
            <div key={row.label} className="flex gap-[2vw] items-center mix-blend-exclusion min-w-0">
              <div
                className="shrink-0 capitalize text-white"
                style={{
                  fontFamily: "'Inconsolata', monospace",
                  fontWeight: 500,
                  fontSize: 'clamp(14px, 1.6vw, 30px)',
                  fontVariationSettings: '"wdth" 100',
                  lineHeight: 1,
                  width: '10vw',
                }}
              >
                {row.label}
              </div>
              <div className="shrink-0 flex items-center justify-center w-[16px]">
                <p className="text-white -rotate-90" style={{ fontFamily: "'Inconsolata', monospace", fontSize: '18px' }}>↓</p>
              </div>
              <div
                className="text-[#ccc] text-justify min-w-0"
                style={{
                  fontFamily: "'Inconsolata', monospace",
                  fontWeight: 400,
                  fontSize: 'clamp(12px, 1.3vw, 22px)',
                  lineHeight: 1.4,
                  fontVariationSettings: '"wdth" 100',
                }}
              >
                {row.lines.map((line, i) => <p key={i}>{line}</p>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
