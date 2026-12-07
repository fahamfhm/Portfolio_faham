import type { LucideIcon } from "lucide-react";
import { ArrowUpRight, GitBranch, Link2, Mail, MapPin } from "lucide-react";
import SectionHead from "@/components/SectionHead";
import { contact } from "@/data/site";

const icons: Record<string, LucideIcon> = {
  email: Mail,
  linkedin: Link2,
  github: GitBranch,
  location: MapPin,
};

export default function Contact() {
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
                return (
                  <div className="channel" key={channel.id}>
                    <span className="channel-ico" aria-hidden="true">
                      <Icon size={16} />
                    </span>
                    <div className="channel-txt">
                      <b>{channel.label}</b>
                      <span className={channel.pending ? "pending" : undefined}>
                        {channel.value}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="contact-aside">
              Select an available date and time in the calendar to book a meeting. Email, LinkedIn
              and GitHub details are not published yet.
            </p>
          </div>

          <div className="booking-panel" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
            <div className="booking-head">
              <span className="mono">Choose a date and time</span>
              <span className="mono-sm">GOOGLE CALENDAR</span>
            </div>

            <iframe
              className="calendar-booking-frame"
              src={contact.meetingUrl}
              title="Choose an available date and time for a Google Calendar meeting"
              loading="lazy"
            />
            <p className="booking-fallback mono-sm">
              Calendar not loading?{" "}
              <a href={contact.meetingUrl} target="_blank" rel="noopener noreferrer">
                Open the booking page
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
