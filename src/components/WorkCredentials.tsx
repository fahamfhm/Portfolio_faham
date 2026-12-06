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
          <li className="experience-timeline-entry" key={`${entry.period}-${entry.role}`}>
            <span className="experience-timeline-period">{entry.period}</span>
            <h4>{entry.role}</h4>
            <p className="experience-timeline-organization">{entry.organization}</p>
            {entry.arrangement ? (
              <span className="experience-timeline-arrangement">{entry.arrangement}</span>
            ) : null}
            {entry.summary ? <p className="experience-timeline-summary">{entry.summary}</p> : null}
            {entry.highlights ? (
              <ul className="experience-timeline-highlights">
                {entry.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            ) : null}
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
          epigraph="A two-column timeline of my software engineering roles and volunteer contributions, with qualifications and credential status below."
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
