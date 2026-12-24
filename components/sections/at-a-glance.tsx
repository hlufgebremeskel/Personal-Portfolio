import type { AtAGlanceItem } from "@/data";
import { isPresent, resolveOptional } from "@/lib/utils";

interface AtAGlanceSectionProps {
  items: ReadonlyArray<AtAGlanceItem>;
}

export function AtAGlanceSection({ items }: AtAGlanceSectionProps) {
  const visibleItems = items.filter((item) => isPresent(item.value));

  return (
    <section
      id="at-a-glance"
      aria-labelledby="at-a-glance-heading"
      className="scroll-mt-16 lg:scroll-mt-12"
    >
      <h2
        id="at-a-glance-heading"
        className="mb-6 font-sans text-[1.75rem] leading-[1.2] font-semibold tracking-[-0.015em] text-sand"
      >
        At a glance
      </h2>

      <dl className="border-t border-reed">
        {visibleItems.map((item) => {
          const href = resolveOptional(item.href);
          return (
            <div
              key={item.id}
              className="grid grid-cols-1 gap-1 border-b border-reed py-3.5 sm:grid-cols-[140px_1fr] sm:gap-6"
            >
              <dt className="font-sans text-[0.9375rem] leading-relaxed font-medium text-mist">
                {item.label}
              </dt>
              <dd className="font-serif text-[1.0625rem] leading-relaxed text-sand">
                {href ? (
                  <a
                    href={href}
                    className="text-aqua underline decoration-reed underline-offset-4 transition-colors hover:decoration-aqua motion-reduce:transition-none"
                  >
                    {item.value}
                  </a>
                ) : (
                  item.value
                )}
              </dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}
