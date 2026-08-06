const inconsolata: React.CSSProperties = {
  fontFamily: "'Inconsolata', monospace",
  fontVariationSettings: '"wdth" 100',
};

const LINKS = [
  { label: 'EMAIL', href: 'mailto:shrutiselvakkumar06@gmail.com' },
  { label: 'LINKEDIN', href: 'http://www.linkedin.com/in/shrutiselvakkumar' },
  { label: 'GITHUB', href: 'https://github.com/shhruti-me' },
  { label: 'CONTRA', href: 'https://contra.com/catandpear' },
];

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative min-h-screen bg-[#1f1f1f] flex items-center"
      style={{ paddingLeft: '96px' }}
    >
      <div className="px-[76px] py-[80px] flex flex-col gap-[101px] w-full">

        {/* Headline */}
        <p
          className="text-[#ccc] uppercase font-bold leading-[1.05]"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(42px, 5.5vw, 70px)',
            maxWidth: '853px',
          }}
        >
          {`If you've come this far,`}
          <br />
          we should probably say hello.
        </p>

        {/* Links */}
        <div className="flex flex-wrap gap-[40px]">
          {LINKS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#ccc] uppercase transition-colors duration-300 hover:text-white"
              style={{ ...inconsolata, fontWeight: 500, fontSize: '20px' }}
            >
              {label} →
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
