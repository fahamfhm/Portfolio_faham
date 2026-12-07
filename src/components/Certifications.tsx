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
  badgeImage?: string | null;
  note?: string | null;
}

const walletCredentials: CredentialCardData[] = digitalBadges.map((badge) => ({
  id: badge.id,
  kind: "Digital badge",
  title: badge.title,
  issuer: badge.issuer,
  meta: badge.dateLabel,
  badgeImage: badge.image,
}));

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
      className={`credential-card${credential.badgeImage ? " credential-card--badge" : ""}`}
      data-reveal
      style={{ "--i": index } as React.CSSProperties}
    >
      <div className="credential-card-head">
        <span className="credential-kind">{credential.kind}</span>
        <span className="credential-meta">{credential.meta}</span>
      </div>

      <div
        className={`credential-mark${credential.badgeImage ? " credential-mark--badge" : ""}`}
        aria-hidden="true"
      >
        {credential.badgeImage ? (
          <img src={credential.badgeImage} alt="" />
        ) : credential.logo ? (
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

        <div className="credential-collection">
          <header className="credential-collection-head">
            <h3>Badge Wallet</h3>
            <span>{String(walletCredentials.length).padStart(2, "0")} DIGITAL BADGES</span>
          </header>
          <div className="credential-grid credential-grid--badges">
            {walletCredentials.map((credential, index) => (
              <CredentialCard credential={credential} index={index} key={credential.id} />
            ))}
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
