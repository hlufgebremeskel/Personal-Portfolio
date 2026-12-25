# Content TODOs

Every missing or unconfirmed content item is tracked here alongside the file where it lives. Values marked `"TODO"` in `/data` are hidden on the site by the helpers in `lib/utils.ts` and must never render visibly.

## Profile and assets (`data/profile.ts`)

| Field                 | Current value | Needed                                                                                                                                                    |
| --------------------- | ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `linkedin`            | `"TODO"`      | LinkedIn profile URL (icon in `data/socials.ts` stays hidden while `TODO`)                                                                                |
| `avatarUrl`           | `"TODO"`      | Optional portrait image at `public/images/hluf.jpg` (monogram `HG` renders while `TODO`)                                                                  |
| `cvUrl`               | `"TODO"`      | PDF file at `public/cv/Hluf-Gebremeskel-CV.pdf` and its root-relative path (CV row on `/` and Download PDF button on `/resume` stay hidden while missing) |
| `atAGlance[cv].value` | `"TODO"`      | Display label for the CV row once the PDF is added                                                                                                        |
| `atAGlance[cv].href`  | `"TODO"`      | Link to the CV PDF once added                                                                                                                             |
| `languages[0].level`  | `"TODO"`      | Proficiency level for Tigrigna (e.g. native, CEFR level)                                                                                                  |
| `languages[1].level`  | `"TODO"`      | Proficiency level for Amharic                                                                                                                             |
| `languages[2].level`  | `"TODO"`      | Proficiency level for English                                                                                                                             |

## Experience (`data/experience.ts`)

| Field                       | Current value                       | Needed                                                         |
| --------------------------- | ----------------------------------- | -------------------------------------------------------------- |
| `experiences[0].org`        | `"Freminatos Charity Organization"` | Confirm exact spelling (GitHub repositories use `"fremnatos"`) |
| `experiences[0].start`      | `"TODO"`                            | Start date for Freminatos Charity Organization role            |
| `experiences[0].bullets[3]` | `"TODO"`                            | One additional concrete achievement (hidden while `TODO`)      |

## Education (`data/education.ts`)

| Field                                | Current value | Needed                                                                                                          |
| ------------------------------------ | ------------- | --------------------------------------------------------------------------------------------------------------- |
| `education[0].entranceExam.maxScore` | `"TODO"`      | Maximum possible score for the Ethiopian University Entrance Examination (display `"out of N"` only once known) |
| `education[1].finalYearProject`      | `"TODO"`      | Final-year project title and summary at Mekelle University                                                      |
| `plannedMilestone.start`             | `"TODO"`      | Planned start date for master's programme (optional, hide while `TODO`)                                         |
| `plannedMilestone.end`               | `"TODO"`      | Planned end date for master's programme (optional, hide while `TODO`)                                           |

## Projects (`data/projects.ts`)

| Project slug           | Missing fields                                            | Notes                                                                                                                                                                                                  |
| ---------------------- | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `freminatos-website`   | `repoUrl`, `demoUrl`, `coverImage`, case study permission | Backend and frontend repos are stored under `repoLinks` from `experience.ts`; confirm whether a single primary `repoUrl` is needed. Case study is disabled (`caseStudyAllowed: false`) until approved. |
| `blog-platform`        | `demoUrl`, `coverImage`                                   | `repoUrl` is set to `https://github.com/hlufgebremeskel/blog-project`.                                                                                                                                 |
| `taskflow`             | `repoUrl`, `demoUrl`, `coverImage`                        | Add GitHub repository URL, live demo URL, and cover image if available.                                                                                                                                |
| `hotel-booking-system` | `repoUrl`, `demoUrl`, `coverImage`                        | Add GitHub repository URL, live demo URL, and cover image if available.                                                                                                                                |
| `expense-tracker`      | `repoUrl`, `demoUrl`, `coverImage`                        | Add GitHub repository URL, live demo URL, and cover image if available.                                                                                                                                |
| `github-user-finder`   | `repoUrl`, `demoUrl`, `coverImage`                        | Add GitHub repository URL, live demo URL, and cover image if available.                                                                                                                                |
| `notespace`            | `repoUrl`, `demoUrl`, `coverImage`                        | Add GitHub repository URL, live demo URL, and cover image if available.                                                                                                                                |
| `skyline`              | `repoUrl`, `demoUrl`, `coverImage`                        | Add GitHub repository URL, live demo URL, and cover image if available.                                                                                                                                |

## Case studies (`content/projects/blog-platform.mdx`)

| Field or section                                                                                        | Current state   | Needed                                                                                                 |
| ------------------------------------------------------------------------------------------------------- | --------------- | ------------------------------------------------------------------------------------------------------ |
| Frontmatter `role`, `date`, `status`, `architecture`, `challenges`, `outcomes`, `demoUrl`, `coverImage` | `"TODO"`        | Fill in verified details from the repository (hidden while `"TODO"`)                                   |
| Body sections (MDX comments)                                                                            | `TODO` comments | Add motivation, architecture notes, authoring/auth workflow, deployment details, and verified outcomes |
