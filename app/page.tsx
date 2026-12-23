import { ThemeToggle } from "@/components/layout/theme-toggle";
import {
  education,
  experiences,
  plannedMilestone,
  profile,
  projects,
  skills,
  socials,
} from "@/data";
import { filterPresent, isPresent } from "@/lib/utils";

export default function HomePage() {
  const visibleSocials = socials.filter((item) => isPresent(item.href));
  const verifiedBullets = experiences.reduce(
    (count, item) => count + filterPresent(item.bullets).length,
    0,
  );
  const nameParts = profile.name.split(" ");

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-2xl flex-col px-6 py-10 sm:py-16">
      <header className="flex items-center justify-between gap-4 border-b border-reed pb-6">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-reed bg-pool font-sans text-[0.9375rem] font-semibold text-sand">
          {profile.monogram}
        </span>
        <ThemeToggle />
      </header>

      <main id="main-content" className="flex flex-1 flex-col gap-8 py-12">
        <div className="flex flex-col gap-3">
          <h1 className="font-sans text-[clamp(3rem,5.2vw,5rem)] leading-none font-bold tracking-[-0.02em] text-sand">
            {nameParts.map((part, index) => (
              <span key={`${part}-${index}`} className="block">
                {part}
              </span>
            ))}
          </h1>
          <p className="font-sans text-[0.9375rem] font-medium text-mist">
            {profile.role}
          </p>
        </div>

        <p className="max-w-[65ch] font-serif text-[1.125rem] leading-[1.65] text-sand">
          {profile.bio}
        </p>

        <div className="border-t border-reed pt-6">
          <pre className="overflow-x-auto rounded-control border border-reed bg-pool p-4 font-mono text-sm leading-relaxed text-mist">
            <code>
              {`data: validated\nlocation: ${profile.location}\nentries: ${education.length} education, ${experiences.length} experience (${verifiedBullets} bullets), ${projects.length} projects, ${skills.groups.length} skill groups, ${visibleSocials.length} active socials, 1 planned (${plannedMilestone.location})`}
            </code>
          </pre>
        </div>
      </main>

      <footer className="border-t border-reed pt-6 font-sans text-[0.9375rem] text-mist">
        <p>
          <span className="text-ochre">Status:</span> {profile.status}
        </p>
      </footer>
    </div>
  );
}
