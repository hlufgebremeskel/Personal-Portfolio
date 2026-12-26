import { FaEnvelope, FaGithub, FaLinkedin, FaTelegram } from "react-icons/fa6";
import type { SocialLink, SocialPlatform } from "@/data";
import { isPresent, resolveOptional } from "@/lib/utils";

interface SocialLinksProps {
  socials: ReadonlyArray<SocialLink>;
}

const iconByPlatform: Record<SocialPlatform, typeof FaGithub> = {
  github: FaGithub,
  linkedin: FaLinkedin,
  telegram: FaTelegram,
  email: FaEnvelope,
};

export function SocialLinks({ socials }: SocialLinksProps) {
  const visibleSocials = socials.filter((item) => isPresent(item.href));

  return (
    <ul
      aria-label="Social links"
      className="m-0 flex list-none flex-wrap items-center gap-3 p-0"
    >
      {visibleSocials.map((item) => {
        const Icon = iconByPlatform[item.id];
        const isExternal = item.id !== "email";
        const handle = resolveOptional(item.handle);
        const ariaLabel = isExternal
          ? handle
            ? `${item.label} (${handle}, opens in a new tab)`
            : `${item.label} (opens in a new tab)`
          : handle
            ? `${item.label} (${handle})`
            : item.label;

        return (
          <li key={item.id}>
            <a
              href={item.href}
              aria-label={ariaLabel}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noreferrer noopener" : undefined}
              className="inline-flex h-10 w-10 items-center justify-center rounded-control border border-reed bg-pool text-mist transition-colors hover:border-reed-strong hover:text-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua motion-reduce:transition-none"
            >
              <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
