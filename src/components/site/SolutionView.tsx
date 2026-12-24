import type { SolutionPageContent } from "@/content/solution-pages";
import { site } from "@/lib/site";

import {
  SyBrowser,
  SyClosing,
  SyDay,
  SyFaq,
  SyHead,
  SyHero,
  SyModules,
  SyPage,
  SyPipeline,
  SyRoles,
  SyRow,
  SySection,
  SyStage,
  SySteps,
} from "./parts";

const start = { href: site.app.register, label: "Ücretsiz başlayın" };
const demo = { href: "/contact", label: "Tanıtım isteyin" };

/**
 * A solution page in the site's one shape: opening → roles → feature rows → a day → modules → three steps →
 * questions → closing. The page's colour is its `tone`; the content comes from src/content/solution-pages.ts.
 */
export function SolutionView({ page }: { page: SolutionPageContent }) {
  return (
    <SyPage tone={page.tone}>
      <SyHero {...page.hero} tone={page.tone} primary={start} secondary={demo} />

      <SySection>
        <SyHead center eyebrow={page.roles.eyebrow} title={page.roles.title} text={page.roles.text} />
        <SyRoles pill={page.roles.pill} roles={page.roles.items} />
      </SySection>

      {page.rows.map((row, i) => (
        <SyRow key={row.title} flip={i % 2 === 1} eyebrow={row.eyebrow} title={row.title} text={row.text} points={row.points}>
          {row.visual.kind === "browser" ? (
            <SyBrowser shot={row.visual.shot} />
          ) : row.visual.kind === "phones" ? (
            <SyStage phones={row.visual.shots} />
          ) : (
            <SyPipeline stages={row.visual.stages} phone={row.visual.phone} />
          )}
        </SyRow>
      ))}

      <SySection>
        <SyHead center eyebrow={page.day.eyebrow} title={page.day.title} text={page.day.text} />
        <SyDay moments={page.day.moments} />
      </SySection>

      <SySection>
        <SyHead center eyebrow="Modüller" title={page.modules.title} text={page.modules.text} />
        <SyModules modules={page.modules.items} />
      </SySection>

      <SySection>
        <SyHead center eyebrow="Başlamak" title="Üç adımda kullanıma hazır." text={page.steps.text} />
        <SySteps steps={page.steps.items} team={page.steps.team} />
      </SySection>

      <SySection>
        <SyHead center eyebrow="Sık sorulanlar" title="Merak edilenler." />
        <SyFaq items={page.faq} />
      </SySection>

      <SyClosing title={page.closing.title} text={page.closing.text} primary={start} secondary={demo} />
    </SyPage>
  );
}
