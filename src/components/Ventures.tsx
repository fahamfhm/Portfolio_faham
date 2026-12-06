import { ArrowUpRight, Plus } from "lucide-react";
import SectionHead from "@/components/SectionHead";
import workbench from "@/assets/images/workbench.jpg";
import { ventures } from "@/data/site";

export default function Ventures() {
  const [flowsuite, dcreate] = ventures;

  return (
    <section id="ventures" className="section section--accent venture-band" aria-labelledby="ventures-title">
      <div className="band-bg" aria-hidden="true">
        <img src={workbench} alt="" loading="lazy" />
      </div>

      <div className="wrap">
        <SectionHead
          index="05"
          titleId="ventures-title"
          kicker="Entrepreneurship — product building"
          title="Beyond Engineering — Building Technology"
          epigraph="Products are where architecture meets consequences: permissions, data and uptime stop being abstract."
        />

        <div className="venture-grid">
          <article className="venture-card" data-reveal>
            <div className="vc-top">
              <span className="vc-role">{flowsuite.role}</span>
              <span className="mono-sm">Technology initiative · Sri Lanka</span>
            </div>

            <h3 className="vc-name">{flowsuite.name}</h3>
            <p className="vc-desc">{flowsuite.description}</p>

            <div className="vc-products">
              {flowsuite.products.map((product, i) => (
                <div className="vc-product" key={product.name}>
                  <span className="pn">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <b>{product.name}</b>
                    <p>{product.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <a
              className="vc-link"
              href={flowsuite.url ?? "#"}
              target={flowsuite.url ? "_blank" : undefined}
              rel={flowsuite.url ? "noreferrer noopener" : undefined}
              aria-disabled={flowsuite.url ? undefined : "true"}
            >
              flowsuite.cc
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </article>

          <article className="venture-card plain" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
            <div className="vc-top">
              <span className="vc-role">{dcreate.role}</span>
              <span className="mono-sm">Digital &amp; creative</span>
            </div>

            <h3 className="vc-name">{dcreate.name}</h3>
            <p className="vc-desc">{dcreate.description}</p>

            <div className="vc-products">
              <div className="vc-product">
                <span className="pn">
                  <Plus size={14} aria-hidden="true" />
                </span>
                <div>
                  <b>Website / social links</b>
                  <p>Placeholder — to be added once the public channels are confirmed.</p>
                </div>
              </div>
            </div>

            <span className="vc-link is-pending">
              Link pending
              <ArrowUpRight size={15} aria-hidden="true" />
            </span>
          </article>
        </div>
      </div>
    </section>
  );
}
