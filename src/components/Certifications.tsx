import { useState } from "react";
import { BadgeCheck } from "lucide-react";
import SectionHead from "@/components/SectionHead";
import { certifications, digitalBadges, professionalQualifications } from "@/data/site";

interface CredentialCardData {
  id: string;
  kind: string;
  title: string;
  issuer: string;
  meta: string;
  logo?: string | null;
  note?: string | null;
}

const additionalCredentials: CredentialCardData[] = [
  ...professionalQualifications.map((qualification) => ({
    id: qualification.title,
    kind: "Professional qualification",
    title: qualification.title,
    issuer: qualification.issuer,
    meta: qualification.year,
    logo: qualification.logo,
  })),
  ...certifications
    .filter((certification) => certification.state === "passed")
    .map((certification) => ({
      id: certification.id,
      kind: "Examination result",
      title: certification.title,
      issuer: certification.issuer,
      meta: certification.meta,
      note:
        certification.id === "sc-100"
          ? "Exam result only — the official Microsoft certification credential has not yet been issued."
          : certification.note,
    })),
];

function CredentialCard({
  credential,
  index,
}: {
  credential: CredentialCardData;
  index: number;
}) {
  return (
    <article
      className="credential-card"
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
  );
}

export default function Certifications() {
  const [selectedBadgeId, setSelectedBadgeId] = useState<string | null>(null);
  const selectedBadge = digitalBadges.find((badge) => badge.id === selectedBadgeId);

  return (
    <section id="credentials" className="section" aria-labelledby="credentials-title">
      <div className="wrap">
        <SectionHead
          index="03"
          titleId="credentials-title"
          kicker="Credentials — qualifications & badges"
          title="A collection of my credentials."
          epigraph="Digital badges, professional qualifications, and passed examination results — all in one place."
        />

        <div className="credential-collection badge-wallet-collection">
          <div
            className={`badge-wallet-layout${selectedBadge ? " badge-wallet-layout--selected" : ""}`}
            role="region"
            aria-label="Digital badge wallet"
            onMouseLeave={() => setSelectedBadgeId(null)}
            onBlur={(event) => {
              const nextTarget = event.relatedTarget;
              if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) {
                setSelectedBadgeId(null);
              }
            }}
          >
            <div className="badge-wallet-grid" role="group" aria-label="Choose a badge">
              {digitalBadges.map((badge) => (
                <button
                  type="button"
                  className={`badge-wallet-item${selectedBadgeId === badge.id ? " is-selected" : ""}`}
                  key={badge.id}
                  aria-label={`View ${badge.title}`}
                  aria-pressed={selectedBadgeId === badge.id}
                  title={badge.title}
                  onClick={() => setSelectedBadgeId(badge.id)}
                  onMouseEnter={() => setSelectedBadgeId(badge.id)}
                  onFocus={() => setSelectedBadgeId(badge.id)}
                >
                  <img src={badge.image} alt="" />
                </button>
              ))}
            </div>

            {selectedBadge ? (
              <aside
                className="badge-wallet-detail"
                key={selectedBadge.id}
                aria-label="Selected badge details"
                aria-live="polite"
              >
                <img className="badge-wallet-detail-image" src={selectedBadge.image} alt="" />
                <div>
                  <h3>{selectedBadge.title}</h3>
                  <p>{selectedBadge.issuer}</p>
                  <span>{selectedBadge.dateLabel}</span>
                </div>
              </aside>
            ) : null}
          </div>
        </div>

        <div className="credential-collection credential-collection--additional">
          <header className="credential-collection-head">
            <h3>Additional credentials</h3>
            <span>{String(additionalCredentials.length).padStart(2, "0")} RECORDS</span>
          </header>
          <div className="credential-grid">
            {additionalCredentials.map((credential, index) => (
              <CredentialCard credential={credential} index={index} key={credential.id} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
