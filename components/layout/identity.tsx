import Image from "next/image";
import type { Profile } from "@/data";
import { resolveOptional } from "@/lib/utils";

interface IdentityBlockProps {
  profile: Profile;
}

export function IdentityBlock({ profile }: IdentityBlockProps) {
  const avatarUrl = resolveOptional(profile.avatarUrl);
  const nameParts = profile.name.split(" ");

  return (
    <div className="flex flex-col gap-5">
      {avatarUrl ? (
        <div className="relative h-16 w-16 overflow-hidden rounded-full border border-reed bg-pool">
          <Image
            src={avatarUrl}
            alt={profile.name}
            fill
            sizes="64px"
            className="object-cover"
          />
        </div>
      ) : (
        <span
          aria-hidden="true"
          className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-reed bg-pool font-sans text-lg font-semibold tracking-[-0.02em] text-sand"
        >
          {profile.monogram}
        </span>
      )}

      <div className="flex flex-col gap-3">
        <h1 className="font-sans text-[clamp(3rem,5.2vw,5rem)] leading-none font-bold tracking-[-0.02em] text-sand">
          {nameParts.map((part, index) => (
            <span key={`${part}-${index}`} className="block">
              {part}
            </span>
          ))}
        </h1>
        <p className="font-sans text-[1.0625rem] leading-snug font-medium text-sand">
          {profile.role}
        </p>
      </div>

      <p className="max-w-[38ch] font-serif text-[1.0625rem] leading-[1.6] text-mist">
        {profile.intro}
      </p>
    </div>
  );
}
