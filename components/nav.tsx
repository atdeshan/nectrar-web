"use client";

const LINKS = ["Pieces", "Lookbook", "About"] as const;

export function Nav() {
  return (
    <nav className="fixed inset-x-0 top-0 z-50 backdrop-blur-2xl bg-black/40">
      <div className="mx-auto px-6 md:px-10 h-14 flex items-center justify-between max-w-site-wide">
        <a
          href="#top"
          className="text-[15px] font-semibold tracking-[0.04em]"
        >
          NOCTRA
        </a>

        <div className="hidden md:flex items-center gap-10">
          {LINKS.map((label) => (
            <a
              key={label}
              href={`#${label.toLowerCase()}`}
              className="nav-link text-[13px] opacity-80 hover:opacity-100 transition-opacity"
            >
              {label}
            </a>
          ))}
        </div>

        {/* Right-side spacer to balance the logo on the left */}
        <span aria-hidden="true" className="inline-block w-16" />
      </div>

      <div className="absolute inset-x-0 bottom-0 h-px bg-white/[0.08]" />
    </nav>
  );
}
