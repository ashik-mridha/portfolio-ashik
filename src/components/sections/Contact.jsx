"use client";

import { useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { notify } from "@/lib/toast";
import { FiCopy, FiGithub, FiLinkedin, FiFacebook, FiMail, FiMapPin, FiPhone, FiSend } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { Container, Section } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/animations/Reveal";
import { copyText } from "@/lib/clipboard";
import { site } from "@/lib/site";
import { LIMITS, validateContact } from "@/lib/validation";

const EMPTY = { name: "", email: "", subject: "", message: "", website: "" };

function Field({ id, label, error, children }) {
  return (
    <div className="group/field">
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-muted transition-colors group-focus-within/field:text-primary-text">
        {label}
      </label>
      <div className="relative">
        {children}
        <span className="pointer-events-none absolute inset-x-3 bottom-0 h-0.5 origin-left scale-x-0 rounded-full bg-gradient-to-r from-primary to-accent transition-transform duration-300 group-focus-within/field:scale-x-100" />
      </div>
      <AnimatePresence>
        {error && (
          <m.p
            id={`${id}-error`}
            role="alert"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-1.5 text-sm text-red-600 dark:text-red-400"
          >
            {error}
          </m.p>
        )}
      </AnimatePresence>
    </div>
  );
}

const inputCls =
  "w-full rounded-xl border border-line bg-bg-elev/60 px-4 py-3 text-sm text-fg outline-none transition-colors placeholder:text-subtle focus:border-primary aria-[invalid=true]:border-red-500";

function SuccessCheck() {
  return (
    <m.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="grid h-full place-items-center py-10 text-center" role="status">
      <div>
        <svg viewBox="0 0 52 52" className="mx-auto h-20 w-20" aria-hidden="true">
          <m.circle cx="26" cy="26" r="24" fill="none" stroke="var(--accent)" strokeWidth="3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6 }} />
          <m.path d="M15 27l8 8 14-16" fill="none" stroke="var(--accent)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4, delay: 0.5 }} />
        </svg>
        <h3 className="mt-5 font-display text-2xl font-bold">Message sent!</h3>
        <p className="mt-2 text-muted">Thanks for reaching out. I&apos;ll get back to you soon.</p>
      </div>
    </m.div>
  );
}

export function Contact() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success
  const [serverError, setServerError] = useState("");
  const formRef = useRef(null);

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const mailtoFallback = (v) => {
    const body = `${v.message}\n\n- ${v.name} (${v.email})`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(v.subject)}&body=${encodeURIComponent(body)}`;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    const { values: clean, errors: errs, ok } = validateContact(values);
    setErrors(errs);
    if (!ok) {
      formRef.current?.querySelector("[aria-invalid='true']")?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...clean, website: values.website }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setStatus("success");
        setValues(EMPTY);
        notify.success("Message sent", { description: "Thanks! I'll reply soon." });
        return;
      }
      if (data.code === "not_configured") {
        setStatus("idle");
        notify.info("Opening your email app", { description: "Direct sending isn't enabled, so I'm using email instead." });
        mailtoFallback(clean);
        return;
      }
      if (data.errors) setErrors(data.errors);
      setServerError(data.message || "Something went wrong. Please try again.");
      setStatus("idle");
    } catch {
      setServerError("Network error. Please check your connection and try again.");
      setStatus("idle");
    }
  };

  const socials = [
    { label: "GitHub", href: site.social.github, Icon: FiGithub },
    { label: "LinkedIn", href: site.social.linkedin, Icon: FiLinkedin },
    { label: "Facebook", href: site.social.facebook, Icon: FiFacebook },
    { label: "WhatsApp", href: site.whatsapp.href, Icon: FaWhatsapp },
  ];

  return (
    <Section id="contact" aria-labelledby="contact-title">
      <Container>
        <SectionHeading
          id="contact-title"
          eyebrow="Get in touch"
          title="Let's"
          highlight="talk"
          subtitle="Have a project idea, a question or just want to say hello? Send a message and I'll get back to you."
        />

        <Reveal className="glass gradient-border grid gap-10 rounded-3xl p-6 sm:p-10 lg:grid-cols-12">
          <div className="flex flex-col gap-8 lg:col-span-5">
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary-text"><FiMail aria-hidden="true" /></span>
                <a href={`mailto:${site.email}`} className="link-underline break-all text-fg">{site.email}</a>
                <button type="button" onClick={() => copyText(site.email, "Email copied")} aria-label="Copy email address" className="ml-auto grid h-9 w-9 shrink-0 place-items-center rounded-full text-subtle hover:bg-fg/5 hover:text-fg">
                  <FiCopy aria-hidden="true" />
                </button>
              </li>
              <li className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary-text"><FiPhone aria-hidden="true" /></span>
                <a href={`tel:${site.phone.tel}`} className="link-underline text-fg">{site.phone.display}</a>
                <button type="button" onClick={() => copyText(site.phone.display, "Phone copied")} aria-label="Copy phone number" className="ml-auto grid h-9 w-9 shrink-0 place-items-center rounded-full text-subtle hover:bg-fg/5 hover:text-fg">
                  <FiCopy aria-hidden="true" />
                </button>
              </li>
              <li className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary-text"><FaWhatsapp aria-hidden="true" /></span>
                <a href={site.whatsapp.href} target="_blank" rel="noopener noreferrer" className="link-underline text-fg">{site.whatsapp.display} <span className="text-subtle">(WhatsApp)</span></a>
              </li>
              <li className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary-text"><FiMapPin aria-hidden="true" /></span>
                <span className="text-muted">{site.location}</span>
              </li>
            </ul>
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-subtle">Find me online</p>
              <ul className="flex gap-3">
                {socials.map(({ label, href, Icon }) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="glass grid h-11 w-11 place-items-center rounded-full text-muted transition-all hover:-translate-y-1 hover:text-primary-text">
                      <Icon aria-hidden="true" size={18} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            {status === "success" ? (
              <div>
                <SuccessCheck />
                <div className="text-center">
                  <Button variant="ghost" onClick={() => setStatus("idle")}>Send another message</Button>
                </div>
              </div>
            ) : (
              <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-5" aria-label="Contact form">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field id="c-name" label="Full name" error={errors.name}>
                    <input id="c-name" name="name" autoComplete="name" value={values.name} onChange={set("name")} maxLength={LIMITS.name} placeholder="Your name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "c-name-error" : undefined} className={inputCls} />
                  </Field>
                  <Field id="c-email" label="Email" error={errors.email}>
                    <input id="c-email" name="email" type="email" autoComplete="email" value={values.email} onChange={set("email")} maxLength={LIMITS.email} placeholder="you@example.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? "c-email-error" : undefined} className={inputCls} />
                  </Field>
                </div>
                <Field id="c-subject" label="Subject" error={errors.subject}>
                  <input id="c-subject" name="subject" value={values.subject} onChange={set("subject")} maxLength={LIMITS.subject} placeholder="What is this about?" aria-invalid={!!errors.subject} aria-describedby={errors.subject ? "c-subject-error" : undefined} className={inputCls} />
                </Field>
                <Field id="c-message" label="Message" error={errors.message}>
                  <textarea id="c-message" name="message" rows={6} value={values.message} onChange={set("message")} maxLength={LIMITS.message} placeholder="Tell me about your project or question..." aria-invalid={!!errors.message} aria-describedby={errors.message ? "c-message-error" : undefined} className={`${inputCls} resize-none`} />
                </Field>

                {/* Honeypot: hidden from people, bots tend to fill it */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                  <label>
                    Website
                    <input tabIndex={-1} autoComplete="off" name="website" value={values.website} onChange={set("website")} />
                  </label>
                </div>

                {serverError && (
                  <p role="alert" className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-700 dark:text-red-300">
                    {serverError}
                  </p>
                )}

                <div>
                  <Button type="submit" size="lg" disabled={status === "sending"} icon={status === "sending" ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" /> : <FiSend aria-hidden="true" />}>
                    {status === "sending" ? "Sending..." : "Send message"}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
