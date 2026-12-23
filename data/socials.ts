import { profile } from "./profile";
import { parseDataOrThrow, socialsSchema, type SocialLink } from "./types";

const rawSocials: SocialLink[] = [
  {
    id: "github",
    label: "GitHub",
    href: profile.github,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: profile.linkedin,
  },
  {
    id: "telegram",
    label: "Telegram",
    href: profile.telegram.url,
    handle: profile.telegram.handle,
  },
  {
    id: "email",
    label: "Email",
    href: `mailto:${profile.email}`,
    handle: profile.email,
  },
];

export const socials = parseDataOrThrow(socialsSchema, rawSocials, "data/socials.ts");
