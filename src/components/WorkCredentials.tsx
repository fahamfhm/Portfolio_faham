import SectionHead from "@/components/SectionHead";
import {
  professionalWorkExperience,
  volunteerExperience,
} from "@/data/site";
import type { ExperienceTimelineEntry } from "@/data/site";

function ExperienceTimelineColumn({
  id,
  title,
  entries,
}: {
  id: string;
  title: string;
  entries: ExperienceTimelineEntry[];
}) {
  return (
    <section className="experience-highlight-column" aria-labelledby={id}>
      <header className="experience-highlight-head">
        <h3 id={id}>{title}</h3>
        <span>{entries.length.toString().padStart(2, "0")} ENTRIES</span>
      </header>

      <ol className="experience-timeline-list">
        {entries.map((entry) => (
          <li
            className={`experience-timeline-entry${entry.logo ? " experience-timeline-entry--with-logo" : ""}`}
            key={`${entry.period}-${entry.role}`}
          >
            {entry.logo ? (
              <span className="timeline-logo timeline-logo--dark">
                <img src={entry.logo} alt="" />
              </span>
            ) : null}
            <div className="experience-timeline-content">
              {entry.logo ? (
                <div className="experience-timeline-heading">
                  <h4>{entry.role}</h4>
                  <span className="experience-timeline-period">{entry.period}</span>
                </div>
              ) : (
                <>
                  <span className="experience-timeline-period">{entry.period}</span>
                  <h4>{entry.role}</h4>
                </>
              )}
              <p className="experience-timeline-organization">{entry.organization}</p>
              {entry.arrangement ? (
                <span className="experience-timeline-arrangement">{entry.arrangement}</span>
              ) : null}
              <p className="experience-timeline-summary">{entry.summary}</p>
            </div>
          </li>
        ))}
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
          />
          <ExperienceTimelineColumn
            id="volunteer-work-title"
            title="Volunteer Experience"
            entries={volunteerExperience}
          />
        </div>

      </div>
    </section>
  );
}
