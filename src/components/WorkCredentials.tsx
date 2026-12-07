import SectionHead from "@/components/SectionHead";
import LogoMarquee from "@/components/LogoMarquee";
import {
  professionalWorkExperience,
  volunteerExperience,
} from "@/data/site";
import type { ExperienceTimelineEntry } from "@/data/site";

function ExperienceTimelineColumn({
  id,
  title,
  entries,
  revealSummaryOnHover = false,
  organizationFirst = false,
}: {
  id: string;
  title: string;
  entries: ExperienceTimelineEntry[];
  revealSummaryOnHover?: boolean;
  organizationFirst?: boolean;
}) {
  return (
    <section
      className={`experience-highlight-column${revealSummaryOnHover ? " experience-highlight-column--volunteer" : ""}`}
      aria-labelledby={id}
    >
      <header className="experience-highlight-head">
        <h3 id={id}>{title}</h3>
        <span>{entries.length.toString().padStart(2, "0")} ENTRIES</span>
      </header>

      <ol className="experience-timeline-list">
        {entries.map((entry) => {
          const hasLogo = Boolean(entry.logo || entry.logoLabel);

          return (
            <li
              className={`experience-timeline-entry${hasLogo ? " experience-timeline-entry--with-logo" : ""}`}
              key={`${entry.period}-${entry.role}`}
              tabIndex={revealSummaryOnHover ? 0 : undefined}
            >
              {hasLogo ? (
                <span
                  className={`timeline-logo${entry.logoLabel ? " timeline-logo--initials" : ""}`}
                >
                  {entry.logo ? (
                    <img src={entry.logo} alt="" />
                  ) : (
                    <span aria-hidden="true">{entry.logoLabel}</span>
                  )}
                </span>
              ) : null}
              <div className="experience-timeline-content">
                {hasLogo ? (
                  <div className="experience-timeline-heading">
                    <h4>{organizationFirst ? entry.organization : entry.role}</h4>
                    <span className="experience-timeline-period">{entry.period}</span>
                  </div>
                ) : (
                  <>
                    <span className="experience-timeline-period">{entry.period}</span>
                    <h4>{organizationFirst ? entry.organization : entry.role}</h4>
                  </>
                )}
                <p className="experience-timeline-organization">
                  {organizationFirst ? entry.role : entry.organization}
                </p>
                {entry.arrangement ? (
                  <span className="experience-timeline-arrangement">{entry.arrangement}</span>
                ) : null}
                <p className="experience-timeline-summary">{entry.summary}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export default function WorkCredentials() {
  return (
    <section
      id="work-credentials"
      className="section"
      aria-labelledby="work-credentials-title"
    >
      <div className="wrap">
        <SectionHead
          kicker="Experience — professional work & volunteering"
          titleId="work-credentials-title"
          title="Professional work. Community impact."
          epigraph="A two-column overview of my software engineering roles and volunteer contributions, with descriptions grounded in the work and service I’ve shared."
        />

        <div className="experience-highlight-grid">
          <ExperienceTimelineColumn
            id="professional-work-title"
            title="Professional Work Experience"
            entries={professionalWorkExperience}
            organizationFirst
          />
          <ExperienceTimelineColumn
            id="volunteer-work-title"
            title="Volunteer Experience"
            entries={volunteerExperience}
            revealSummaryOnHover
            organizationFirst
          />
        </div>

        <LogoMarquee
          label="Experience organization logos"
          logos={[...professionalWorkExperience, ...volunteerExperience].map((entry) => ({
            name: entry.organization,
            logo: entry.logo,
            initials: entry.logoLabel,
          }))}
        />
      </div>
    </section>
  );
}
