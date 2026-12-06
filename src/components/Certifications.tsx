import { BadgeCheck } from "lucide-react";
import SectionHead from "@/components/SectionHead";
import { certifications, professionalQualifications } from "@/data/site";

const credentials = [
  ...professionalQualifications.map((qualification) => ({
    id: qualification.title,
    kind: "Professional qualification",
    title: qualification.title,
    issuer: qualification.issuer,
    meta: qualification.year,
    logo: qualification.logo,
    note: null,
  })),
  ...certifications
    .filter((certification) => certification.state === "passed")
    .map((certification) => ({
      id: certification.id,
      kind: "Examination result",
      title: certification.title,
      issuer: certification.issuer,
      meta: certification.meta,
      logo: null,
      note:
        certification.id === "sc-100"
          ? "Exam result only — the official Microsoft certification credential has not yet been issued."
          : certification.note,
    })),
];

export default function Certifications() {
  return (
    <section id="credentials" className="section" aria-labelledby="credentials-title">
      <div className="wrap">
        <SectionHead
          index="04"
          titleId="credentials-title"
          kicker="Credentials — qualifications & badges"
          title="A collection of my credentials."
          epigraph="Professional qualifications and passed examination results, presented together in one place."
        />

        <div className="credential-grid">
          {credentials.map((credential, index) => (
            <article
              className="credential-card"
              key={credential.id}
              data-reveal
              style={{ "--i": index } as React.CSSProperties}
            >
              <div className="credential-card-head">
                <span className="credential-kind">{credential.kind}</span>
                <span className="credential-meta">{credential.meta}</span>
              </div>

              <div className="credential-mark" aria-hidden="true">
                {credential.logo ? (
                  <img src={credential.logo} alt="" />
                ) : (
                  <BadgeCheck size={34} strokeWidth={1.5} />
                )}
              </div>

              <h3>{credential.title}</h3>
              <p className="credential-issuer">{credential.issuer}</p>
              {credential.note ? <p className="credential-note">{credential.note}</p> : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
