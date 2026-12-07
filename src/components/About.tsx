import SectionHead from "@/components/SectionHead";
import LogoMarquee from "@/components/LogoMarquee";
import { educationHistory, professionalQualifications, profile } from "@/data/site";

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="wrap">
        <SectionHead
          index="01"
          titleId="about-title"
          kicker="About — networks to security"
          title="Networks are my foundation. Security is my direction."
          epigraph="I bring an engineer’s curiosity to the systems I’m learning to protect."
        />

        <div className="about-grid">
          <div className="prose about-story" data-reveal>
            <div className="about-overview">
              <span className="about-overview-label">PROFILE SUMMARY</span>
              <p className="lead">{profile.intro}</p>
            </div>

            <div className="about-timeline">
              <article className="about-entry">
                <span className="about-entry-index">01</span>
                <div className="about-entry-copy">
                  <div className="about-entry-title">
                    <h3 tabIndex={0}>Academic background</h3>
                    <span>2024 — PRESENT</span>
                  </div>
                  <div className="about-entry-reveal" data-reveal="exclusive">
                    <p>
                      I am an undergraduate reading for a Bachelor of Information and Communication
                      Technology (Honours) — Network Technology at the Faculty of Technology,
                      University of Sri Jayewardenepura, Sri Lanka, from 2024 to the present. My
                      studies cover computer networks, network administration, information security,
                      cybersecurity, software engineering, operating systems, database systems and
                      network infrastructure.
                    </p>
                  </div>
                </div>
              </article>

              <article className="about-entry">
                <span className="about-entry-index">02</span>
                <div className="about-entry-copy">
                  <div className="about-entry-title">
                    <h3 tabIndex={0}>Technology journey</h3>
                    <span>ENGINEERING → SECURITY</span>
                  </div>
                  <div className="about-entry-reveal" data-reveal="exclusive">
                    <p>
                      I came to security through engineering. Building software as an intern at IT
                      Starter (Pvt) Ltd — frontend work, REST API integration, database-driven
                      applications, debugging and testing — taught me how systems are supposed to
                      behave. Studying networks taught me how they actually behave. Cybersecurity is
                      where those two threads meet: understanding a system deeply enough to spot when
                      something is wrong with it.
                    </p>
                  </div>
                </div>
              </article>

              <article className="about-entry">
                <span className="about-entry-index">03</span>
                <div className="about-entry-copy">
                  <div className="about-entry-title">
                    <h3 tabIndex={0}>Security practice</h3>
                    <span>LABS / LEARNING</span>
                  </div>
                  <div className="about-entry-reveal" data-reveal="exclusive">
                    <p>
                      My practical work so far centres on a virtualised mini SOC lab built with
                      Wazuh, Sysmon and Windows event collection on VMware, network analysis with
                      Nmap and Wireshark, and a red-team lab that is still being developed. I am
                      careful about labelling: these are learning environments and active practical
                      projects, not professional SOC or penetration testing employment.
                    </p>
                  </div>
                </div>
              </article>

              <article className="about-entry">
                <span className="about-entry-index">04</span>
                <div className="about-entry-copy">
                  <div className="about-entry-title">
                    <h3 tabIndex={0}>Building &amp; entrepreneurship</h3>
                    <span>PRODUCTS / VENTURES</span>
                  </div>
                  <div className="about-entry-reveal" data-reveal="exclusive">
                    <p>
                      Alongside study and security work I found FlowSuite, where I build products
                      such as Flow POS and EdeXa, and I co-found DCreate, a digital and creative
                      technology initiative. Building my own products keeps my engineering honest —
                      architecture, data modelling and access control all have consequences when
                      real users depend on them.
                    </p>
                  </div>
                </div>
              </article>

              <article className="about-entry">
                <span className="about-entry-index">05</span>
                <div className="about-entry-copy">
                  <div className="about-entry-title">
                    <h3 tabIndex={0}>Career aspirations</h3>
                    <span>WHERE I’M HEADING</span>
                  </div>
                  <div className="about-entry-reveal" data-reveal="exclusive">
                    <p>
                      I am working toward roles in red team operations, penetration testing,
                      security operations (SOC), network security, vulnerability assessment and
                      infrastructure security — supported by a software engineering foundation and
                      an entrepreneurial habit of shipping things.
                    </p>
                  </div>
                </div>
              </article>
            </div>

            <div className="about-focus">
              <p className="about-focus-label">AREAS I’M BUILDING TOWARD</p>
              <div className="focus-list">
                {profile.focus.map((f) => (
                  <div className="focus-pill" key={f.label}>
                    <b>{f.label}</b>
                    <span>{f.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="about-aside" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
            <div className="datasheet education-timeline" aria-label="Educational timeline">
              <div className="datasheet-head">
                <span className="mono">Academic Qualification</span>
              </div>
              <ol className="education-timeline-list">
                {educationHistory.map((entry) => (
                  <li className="education-timeline-entry" key={entry.period}>
                    <div className="education-timeline-content">
                      <div className="education-timeline-heading">
                        <h3>{entry.institution}</h3>
                        <span className="education-timeline-period">{entry.period}</span>
                      </div>
                      <p>{entry.qualification}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <section className="datasheet about-professional-qualifications">
              <div className="datasheet-head">
                <span className="mono">Professional qualifications</span>
              </div>
              <ul className="education-timeline-list about-qualification-list">
                {professionalQualifications.map((qualification) => (
                  <li
                    className="education-timeline-entry about-qualification-entry"
                    key={qualification.title}
                  >
                    <div className="education-timeline-content">
                      <div className="education-timeline-heading">
                        <h3>{qualification.issuer}</h3>
                        <span className="education-timeline-period">{qualification.year}</span>
                      </div>
                      <p>{qualification.title}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>

        <LogoMarquee
          label="Academic and professional qualification logos"
          logos={[
            ...educationHistory.map((entry) => ({
              name: entry.institution,
              logo: entry.logo,
            })),
            ...professionalQualifications.map((qualification) => ({
              name: qualification.issuer,
              logo: qualification.logo,
            })),
          ]}
        />
      </div>
    </section>
  );
}
