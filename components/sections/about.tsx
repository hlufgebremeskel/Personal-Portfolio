interface AboutSectionProps {
  bio: string;
}

export function AboutSection({ bio }: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-16 lg:scroll-mt-12"
    >
      <h2
        id="about-heading"
        className="mb-6 font-sans text-[1.75rem] leading-[1.2] font-semibold tracking-[-0.015em] text-sand"
      >
        About
      </h2>

      <p className="max-w-[65ch] font-serif text-[1.125rem] leading-[1.65] text-sand">
        {bio}
      </p>
    </section>
  );
}
