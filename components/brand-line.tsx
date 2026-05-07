import { MaskedText } from "./masked-text";

export function BrandLine() {
  return (
    <section id="pieces" className="bg-bg-light text-fg-dark py-32 md:py-56 px-6 md:px-10 scroll-mt-14">
      <div className="mx-auto max-w-[1400px]">
        <h2
          className="font-light leading-[1.06] tracking-[-0.035em] max-w-[26ch]"
          style={{ fontSize: "clamp(2rem, 5.6vw, 5rem)" }}
        >
          <MaskedText
            text="Five pieces. Designed to be worn after the lights go out."
            stagger={0.055}
          />
        </h2>
      </div>
    </section>
  );
}
