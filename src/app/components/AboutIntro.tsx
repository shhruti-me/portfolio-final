export function AboutIntro() {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#1f1f1f]">
      <div
        className="absolute inset-0 flex items-center"
        style={{ paddingLeft: 'calc(96px + 2vw)' }}
      >
        <div className="flex items-center gap-[clamp(40px,9vw,176px)]">

          {/* Left block: ABOUT heading + intro lines */}
          <div className="shrink-0">
            <p
              className="text-white uppercase leading-none mb-8"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: 'clamp(52px, 6.5vw, 80px)',
                fontStyle: 'normal',
              }}
            >
              ABOUT
            </p>
            <div
              className="text-white capitalize"
              style={{
                fontFamily: "'Inconsolata', monospace",
                fontWeight: 500,
                fontSize: 'clamp(18px, 2vw, 30px)',
                lineHeight: 1.4,
              }}
            >
              <p>hello. i'm shruti.</p>
              <p>And I like things that make sense.</p>
              <p>Interfaces.</p>
              <p>Systems.</p>
              <p>Occasionally people.</p>
            </div>
          </div>

          {/* Arrow divider */}
          <div className="shrink-0 flex items-center justify-center w-[16px]">
            <p
              className="text-white -rotate-90"
              style={{
                fontFamily: "'Inconsolata', monospace",
                fontWeight: 400,
                fontSize: 'clamp(20px, 1.8vw, 25px)',
              }}
            >
              ↓
            </p>
          </div>

          {/* Right block: descriptor — bottom-aligned with left block */}
          <div
            className="text-white capitalize max-w-[510px] self-end"
            style={{
              fontFamily: "'Inconsolata', monospace",
              fontWeight: 400,
              fontSize: 'clamp(16px, 1.6vw, 25px)',
              lineHeight: 1.5,
            }}
          >
            <p>A designer and developer interested in thoughtful digital experiences.</p>
            <p className="mt-2">Currently exploring generative AI, design systems, and creative technology.</p>
          </div>

        </div>
      </div>
    </div>
  );
}
