interface SectionHeadProps {
  index?: string;
  kicker: string;
  title: string;
  epigraph?: string;
  titleId?: string;
}

export default function SectionHead({ index, kicker, title, epigraph, titleId }: SectionHeadProps) {
  return (
    <header className={`section-head${index ? "" : " section-head--unindexed"}`} data-reveal>
      {index ? (
        <div className="sec-stamp">
          <span className="sec-no">§ {index}</span>
          <span className="sec-rule" aria-hidden="true" />
        </div>
      ) : null}
      <div className="sec-content">
        <p className="sec-kicker">{kicker}</p>
        <h2 className="sec-title" id={titleId}>
          {title}
        </h2>
        {epigraph ? <p className="epigraph">{epigraph}</p> : null}
      </div>
    </header>
  );
}
