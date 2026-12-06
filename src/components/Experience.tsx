import SectionHead from "@/components/SectionHead";
import { timeline } from "@/data/site";

export default function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="wrap">
        <SectionHead
          index="04"
          titleId="experience-title"
          kicker="Experience — internship, study, ventures"
          title="One internship, one degree in progress, two things I am building"
          epigraph="Stated exactly as it is: an engineering internship, undergraduate study, and my own product work — no security employment is claimed."
        />

        <div className="tl">
          {timeline.map((entry, i) => (
            <article
              className={`tl-item tone-${entry.tone}`}
              key={entry.id}
              data-reveal
              style={{ "--i": i } as React.CSSProperties}
            >
              <div className="tl-period">
                {entry.period}
                {entry.periodNote ? <small>{entry.periodNote}</small> : null}
              </div>

              <div>
                <h3 className="tl-role">{entry.role}</h3>
                <p className="tl-org">{entry.org}</p>
                <p className="tl-summary">{entry.summary}</p>
                <ul className="tl-points">
                  {entry.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
