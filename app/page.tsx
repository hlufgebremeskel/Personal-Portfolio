import { HomeShell } from "@/components/layout/home-shell";
import { IdentityBlock } from "@/components/layout/identity";
import { SocialLinks } from "@/components/layout/social-links";
import { StatusIndicator } from "@/components/layout/status-indicator";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { AboutSection } from "@/components/sections/about";
import { AtAGlanceSection } from "@/components/sections/at-a-glance";
import { ContactSection } from "@/components/sections/contact";
import { EducationExperienceSection } from "@/components/sections/education-experience";
import { Footer } from "@/components/sections/footer";
import { ProjectsSection } from "@/components/sections/projects";
import { SkillsSection } from "@/components/sections/skills";
import {
  education,
  experiences,
  navSections,
  plannedMilestone,
  profile,
  projects,
  skills,
  socials,
} from "@/data";

export default function HomePage() {
  return (
    <HomeShell
      name={profile.name}
      sections={navSections}
      identity={<IdentityBlock profile={profile} />}
      meta={
        <>
          <SocialLinks socials={socials} />
          <div className="flex flex-col items-start gap-4">
            <StatusIndicator status={profile.status} />
            <ThemeToggle />
          </div>
        </>
      }
    >
      <AtAGlanceSection items={profile.atAGlance} />
      <AboutSection bio={profile.bio} />
      <EducationExperienceSection
        education={education}
        experiences={experiences}
        planned={plannedMilestone}
      />
      <ProjectsSection projects={projects} />
      <SkillsSection skills={skills} />
      <ContactSection intro={profile.contactIntro} email={profile.email} />
      <Footer note={profile.footerNote} name={profile.name} />
    </HomeShell>
  );
}
