import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import { Check, Copy, GitBranch, Link2, Mail, MapPin, Send } from "lucide-react";
import SectionHead from "@/components/SectionHead";
import { contact } from "@/data/site";

const icons: Record<string, LucideIcon> = {
  email: Mail,
  linkedin: Link2,
  github: GitBranch,
  location: MapPin,
};

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const empty: FormState = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState<FormState>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [prepared, setPrepared] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const update = (key: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = "Please enter your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = "Enter a valid email address";
    if (form.subject.trim().length > 120) next.subject = "Keep the subject under 120 characters";
    if (!form.message.trim()) next.message = "Please write a message";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setPrepared(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\nSubject: ${
        form.subject.trim() || "(no subject)"
      }\n\n${form.message.trim()}`
    );
    setCopied(false);
  };

  const copy = async () => {
    if (!prepared) return;
    try {
      await navigator.clipboard.writeText(prepared);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="wrap">
        <SectionHead
          index="05"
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
              Email address, LinkedIn and GitHub profiles are placeholders in this build — they will
              be replaced with verified links as soon as they are supplied. Until then, please treat
              every contact channel on this page as pending.
            </p>
          </div>

          <div className="form-panel" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
            <div className="form-head">
              <span className="mono">Message form</span>
              <span className="mono-sm">Ref · MSG-01</span>
            </div>

            {prepared ? (
              <div className="form-done" role="status">
                <h3>Message prepared — not sent</h3>
                <p>
                  This site has no backend and no email service connected, so nothing has been
                  transmitted. Your message is ready below: copy it and send it directly once the
                  email address is published.
                </p>
                <pre>{prepared}</pre>
                <div className="form-actions">
                  <button type="button" className="btn" onClick={copy}>
                    {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                    {copied ? "Copied" : "Copy message"}
                  </button>
                  <button
                    type="button"
                    className="btn btn-quiet"
                    onClick={() => {
                      setPrepared(null);
                      setForm(empty);
                    }}
                  >
                    Write another
                  </button>
                </div>
                <p className="cert-note">
                  Integration note: connect a form service (e.g. a serverless function or a form
                  API) and this panel becomes a real submission path.
                </p>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <p className="form-note">
                  <span aria-hidden="true">!</span>
                  No backend or email service is configured. Submitting validates your message and
                  prepares it for copying — nothing is delivered from this page.
                </p>

                <div className="field">
                  <label htmlFor="cf-name">Name</label>
                  <input
                    id="cf-name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    className={errors.name ? "is-error" : undefined}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "cf-name-err" : undefined}
                    placeholder="Your name"
                  />
                  {errors.name ? (
                    <span className="field-err" id="cf-name-err">
                      {errors.name}
                    </span>
                  ) : null}
                </div>

                <div className="field">
                  <label htmlFor="cf-email">Email</label>
                  <input
                    id="cf-email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    className={errors.email ? "is-error" : undefined}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "cf-email-err" : undefined}
                    placeholder="you@company.com"
                  />
                  {errors.email ? (
                    <span className="field-err" id="cf-email-err">
                      {errors.email}
                    </span>
                  ) : null}
                </div>

                <div className="field">
                  <label htmlFor="cf-subject">Subject — optional</label>
                  <input
                    id="cf-subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => update("subject", e.target.value)}
                    className={errors.subject ? "is-error" : undefined}
                    placeholder="Role, project or question"
                  />
                  {errors.subject ? (
                    <span className="field-err">{errors.subject}</span>
                  ) : null}
                </div>

                <div className="field">
                  <label htmlFor="cf-message">Message</label>
                  <textarea
                    id="cf-message"
                    value={form.message}
                    onChange={(e) => update("message", e.target.value)}
                    className={errors.message ? "is-error" : undefined}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "cf-message-err" : undefined}
                    placeholder="Tell me about the role, the team or the problem you are working on."
                  />
                  {errors.message ? (
                    <span className="field-err" id="cf-message-err">
                      {errors.message}
                    </span>
                  ) : null}
                </div>

                <div className="form-actions">
                  <button type="submit" className="btn btn-primary">
                    Prepare message
                    <Send size={15} aria-hidden="true" />
                  </button>
                  <span className="mono-sm">Validation only · no transmission</span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
