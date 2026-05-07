const FOLLOW_LINKS = ["Instagram", "TikTok", "Newsletter"] as const;

export function Footer() {
  return (
    <footer id="about" className="bg-bg text-fg px-6 md:px-10 pt-24 md:pt-32 pb-12 scroll-mt-14">
      <div className="mx-auto max-w-site">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 pb-16">
          <div className="md:col-span-7">
            <div className="text-[22px] font-semibold tracking-[0.04em] mb-6">
              NOCTRA
            </div>
            <p className="text-[14px] leading-[1.6] text-fg-muted max-w-[36ch]">
              A wardrobe for the in-between hours. Designed in Lisbon. Made in
              small numbers.
            </p>
          </div>

          <div className="md:col-span-5">
            <div className="text-[11px] tracking-[0.30em] uppercase font-medium text-fg-muted mb-5">
              Follow
            </div>
            <ul className="space-y-3">
              {FOLLOW_LINKS.map((label) => (
                <li key={label}>
                  <a
                    href="#"
                    className="nav-link text-[13px] opacity-80 hover:opacity-100 transition-opacity"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/[0.08] pt-6 flex flex-col md:flex-row md:items-center justify-between gap-3 text-[11px] tracking-[0.20em] uppercase font-medium text-fg-muted">
          <span>&copy; 2026 NOCTRA</span>
          <span>Designed in Lisbon</span>
        </div>
      </div>
    </footer>
  );
}
