import { useEffect } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";
import type { LucideIcon } from "lucide-react";
import { GitBranch, Link2, Mail, MapPin } from "lucide-react";
import SectionHead from "@/components/SectionHead";
import type { Theme } from "@/components/ThemeToggle";
import { contact } from "@/data/site";

const icons: Record<string, LucideIcon> = {
  email: Mail,
  linkedin: Link2,
  github: GitBranch,
  location: MapPin,
};

interface ContactProps {
  theme: Theme;
}

export default function Contact({ theme }: ContactProps) {
  useEffect(() => {
    void (async () => {
      const cal = await getCalApi({ namespace: "portfolio" });
      cal("ui", {
        hideEventTypeDetails: false,
        theme,
        layout: "month_view",
        cssVarsPerTheme: {
          dark: { "cal-bg": "#070b14", "cal-bg-muted": "#070b14" },
          light: { "cal-bg": "#f8fafc", "cal-bg-muted": "#f8fafc" },
        },
      });
    })();
  }, [theme]);

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="wrap">
        <SectionHead
          index="06"
          titleId="contact-title"
          kicker="Contact — open to cybersecurity opportunities"
          title="Let's talk about security work"
          epigraph="I am looking for internships, junior roles and collaboration in red teaming, SOC and network security."
        />

        <div className="contact-grid">
          <div data-reveal>
            <div>
              {contact.channels.map((channel) => {
                const Icon = icons[channel.id] ?? Mail;
                const isExternal =
                  channel.href !== null && !channel.href.startsWith("mailto:");
                return (
                  <div className="channel" key={channel.id}>
                    <span className="channel-ico" aria-hidden="true">
                      <Icon size={16} />
                    </span>
                    <div className="channel-txt">
                      <b>{channel.label}</b>
                      {channel.href ? (
                        <a
                          href={channel.href}
                          target={isExternal ? "_blank" : undefined}
                          rel={isExternal ? "noreferrer" : undefined}
                        >
                          {channel.value}
                        </a>
                      ) : (
                        <span>{channel.value}</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

          <div className="booking-panel" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
            <Cal
              key={theme}
              namespace="portfolio"
              calLink="faham-fahim-bttsnu/portfolio"
              style={{
                width: "100%",
                height: "100%",
                overflow: "hidden",
                overscrollBehavior: "contain",
              }}
              config={{
                layout: "month_view",
                theme,
                useSlotsViewOnSmallScreen: "true",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
