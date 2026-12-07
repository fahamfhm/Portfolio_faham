import { professionalWorkExperience, volunteerExperience } from "@/data/site";

const organizations = [...professionalWorkExperience, ...volunteerExperience];

function OrganizationLogos({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul
      className={`experience-logo-list${duplicate ? " experience-logo-list--duplicate" : ""}`}
      aria-label={duplicate ? undefined : "Organizations from professional and volunteer experience"}
      aria-hidden={duplicate || undefined}
    >
      {organizations.map((entry) => (
        <li
          className="experience-logo-item"
          key={`${entry.organization}-${entry.period}`}
          aria-label={entry.organization}
          title={entry.organization}
        >
          <span
            className={`experience-logo-mark${entry.logoLabel ? " experience-logo-mark--initials" : ""}`}
          >
            {entry.logo ? (
              <img src={entry.logo} alt="" />
            ) : (
              <span aria-hidden="true">{entry.logoLabel}</span>
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function ExperienceLogoMarquee() {
  return (
    <section className="experience-logo-gallery" aria-label="Experience organization logos">
      <div className="experience-logo-marquee">
        <div className="experience-logo-track">
          <OrganizationLogos />
          <OrganizationLogos duplicate />
        </div>
      </div>
    </section>
  );
}
