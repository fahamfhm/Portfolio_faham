export interface LogoMarqueeEntry {
  name: string;
  logo?: string;
  initials?: string;
}

function LogoItems({
  logos,
  label,
  duplicate = false,
}: {
  logos: LogoMarqueeEntry[];
  label: string;
  duplicate?: boolean;
}) {
  return (
    <ul
      className={`logo-marquee-list${duplicate ? " logo-marquee-list--duplicate" : ""}`}
      aria-label={duplicate ? undefined : label}
      aria-hidden={duplicate || undefined}
    >
      {logos.map((entry, index) => (
        <li
          className="logo-marquee-item"
          key={`${entry.name}-${index}`}
          aria-label={entry.name}
          title={entry.name}
        >
          <span
            className={`logo-marquee-mark${entry.initials ? " logo-marquee-mark--initials" : ""}`}
          >
            {entry.logo ? (
              <img src={entry.logo} alt="" />
            ) : (
              <span aria-hidden="true">{entry.initials}</span>
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function LogoMarquee({
  label,
  logos,
}: {
  label: string;
  logos: LogoMarqueeEntry[];
}) {
  return (
    <section className="logo-marquee-gallery" aria-label={label}>
      <div className="logo-marquee">
        <div className="logo-marquee-track">
          <LogoItems logos={logos} label={label} />
          <LogoItems logos={logos} label={label} duplicate />
          <LogoItems logos={logos} label={label} duplicate />
          <LogoItems logos={logos} label={label} duplicate />
        </div>
      </div>
    </section>
  );
}
