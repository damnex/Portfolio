const workshops = [
  {
    id: "iot-embedded",
    meta: "01 / 03 · IOT & EMBEDDED SYSTEMS",
    accent: "#2F80FF",
    src: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7478672892830896128?collapsed=1",
    title: "Workshop Post 1 — IoT & Embedded Systems",
  },
  {
    id: "prototyping-making",
    meta: "02 / 03 · PROTOTYPING & MAKING",
    accent: "#F59E0B",
    src: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7538248846771003392?collapsed=1",
    title: "Workshop Post 2 — Prototyping & Making",
  },
  {
    id: "robotics-automation",
    meta: "03 / 03 · ROBOTICS & AUTOMATION",
    accent: "#F43F5E",
    src: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7541441356125224960?collapsed=1",
    title: "Workshop Post 3 — Robotics & Automation",
  },
];

export default function Workshops() {
  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="workshops" className="relative py-20 sm:py-24 px-4 sm:px-6 overflow-hidden">
      {/* Subtle radial glow accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 35%, rgba(47,128,255,0.045) 0%, transparent 65%)",
        }}
      />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Section Header */}
        <div className="mb-12 sm:mb-16">
          <div className="section-label">// SECTION_07</div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mb-3 font-mono text-xs tracking-[0.15em] uppercase">
            <span className="inline-flex items-center gap-2" style={{ color: "#2F80FF" }}>
              <span
                className="status-dot w-2 h-2 rounded-full flex-shrink-0"
                style={{
                  background: "#2F80FF",
                  boxShadow: "0 0 10px rgba(47,128,255,0.85)",
                }}
              />
              WORKSHOPS &amp; OUTREACH
            </span>
            <span style={{ color: "rgba(255,255,255,0.28)" }} aria-hidden="true">
              /
            </span>
            <span style={{ color: "rgba(255,255,255,0.45)" }}>
              HANDS-ON LEARNING · REAL-WORLD IMPACT
            </span>
          </div>

          <h2 className="section-title">SHARING WHAT I BUILD.</h2>
          <div className="section-divider" />
          <p
            className="mt-6 text-sm max-w-2xl"
            style={{ color: "rgba(255,255,255,0.55)", lineHeight: "1.8" }}
          >
            Practical, hands-on sessions where I help students turn curiosity into working hardware,
            connected systems, and real prototypes.
          </p>
        </div>

        {/* 3-Column Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {workshops.map((workshop) => (
            <article
              key={workshop.id}
              data-testid={`workshop-card-${workshop.id}`}
              className="glass-card min-w-0 rounded-lg p-4 sm:p-5 relative overflow-hidden group flex flex-col"
            >
              {/* Top accent hairline */}
              <div
                className="absolute top-0 left-0 right-0 h-px opacity-75 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: `linear-gradient(90deg, transparent, ${workshop.accent}, transparent)`,
                  boxShadow: `0 0 8px ${workshop.accent}`,
                }}
              />

              {/* Corner hover highlights */}
              <div
                className="absolute top-0 right-0 w-10 h-10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-tr-lg"
                style={{
                  borderTop: `1px solid ${workshop.accent}70`,
                  borderRight: `1px solid ${workshop.accent}70`,
                }}
              />
              <div
                className="absolute bottom-0 left-0 w-10 h-10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-bl-lg"
                style={{
                  borderBottom: `1px solid ${workshop.accent}70`,
                  borderLeft: `1px solid ${workshop.accent}70`,
                }}
              />

              {/* Top meta label */}
              <div className="flex items-center justify-between gap-2 mb-3.5">
                <span
                  className="font-mono text-[0.68rem] tracking-[0.14em] uppercase truncate"
                  style={{ color: workshop.accent }}
                >
                  {workshop.meta}
                </span>
                <span
                  className="w-1.5 h-1.5 rounded-full flex-shrink-0 opacity-75 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: workshop.accent,
                    boxShadow: `0 0 6px ${workshop.accent}`,
                  }}
                  aria-hidden="true"
                />
              </div>

              {/* Responsive rounded iframe wrapper */}
              <div
                className="relative w-full overflow-hidden rounded-md border transition-colors duration-300"
                style={{
                  borderColor: "rgba(47,128,255,0.16)",
                  background: "#08090c",
                }}
              >
                <iframe
                  src={workshop.src}
                  width={504}
                  height={626}
                  allowFullScreen
                  loading="lazy"
                  title={workshop.title}
                  className="block w-full h-[540px] lg:h-[626px] border-0"
                />
              </div>

              {/* Bottom hover border glow */}
              <div
                className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  background: `linear-gradient(90deg, transparent, ${workshop.accent}, transparent)`,
                  boxShadow: `0 0 8px ${workshop.accent}`,
                }}
              />
            </article>
          ))}
        </div>

        {/* Bottom Ticker Bar */}
        <div
          data-testid="workshops-ticker-bar"
          className="mt-8 glass-card rounded-lg px-4 sm:px-6 py-3.5 relative overflow-hidden"
          style={{ borderColor: "rgba(47,128,255,0.22)" }}
        >
          <div
            className="absolute top-0 left-0 right-0 h-px pointer-events-none"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(47,128,255,0.55), rgba(245,158,11,0.35), transparent)",
            }}
          />

          <div className="flex flex-wrap items-center justify-center sm:justify-between gap-x-3 gap-y-2 font-mono text-[0.68rem] sm:text-xs tracking-[0.14em] uppercase text-center sm:text-left">
            <span style={{ color: "rgba(255,255,255,0.62)" }}>
              3+ WORKSHOPS DELIVERED · IOT · PROTOTYPING · ROBOTICS ·
            </span>
            <a
              href="#contact"
              onClick={scrollToContact}
              data-testid="workshops-invite-link"
              className="inline-flex items-center gap-1 font-semibold transition-all duration-200 hover:brightness-125 hover:translate-x-0.5"
              style={{ color: "#2F80FF" }}
            >
              INVITE ME FOR A SESSION ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
