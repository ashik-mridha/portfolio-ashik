import Link from "next/link";
import { FiGithub, FiLinkedin, FiFacebook, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { navItems, site } from "@/lib/site";

const socials = [
  { label: "GitHub", href: site.social.github, icon: FiGithub },
  { label: "LinkedIn", href: site.social.linkedin, icon: FiLinkedin },
  { label: "Facebook", href: site.social.facebook, icon: FiFacebook },
  { label: "WhatsApp", href: site.whatsapp.href, icon: FaWhatsapp },
];

export function Footer() {
  return (
    <footer className="relative border-t border-line bg-bg/60 backdrop-blur">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3" aria-label={`${site.name} - home`}>
              <Logo size={40} />
              <span className="font-display text-xl font-bold">{site.name}</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
              {site.roles[0]} building responsive, high-performance web applications.
            </p>
            <ul className="mt-6 flex gap-3">
              {socials.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="glass grid h-10 w-10 place-items-center rounded-full text-muted transition-all hover:-translate-y-1 hover:text-primary-text"
                  >
                    <Icon aria-hidden="true" size={18} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-primary-text">Quick access</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              {navItems.map((n) => (
                <li key={n.id}>
                  <Link href={n.id === "home" ? "/" : `/#${n.id}`} className="link-underline hover:text-fg">
                    {n.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/projects" className="link-underline hover:text-fg">
                  All projects
                </Link>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-primary-text">Contact</h2>
            <ul className="mt-4 space-y-3.5 text-sm text-muted">
              <li className="flex items-start gap-2.5">
                <FiMapPin aria-hidden="true" className="mt-0.5 shrink-0 text-primary-text" />
                <span>{site.location}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <FiMail aria-hidden="true" className="shrink-0 text-primary-text" />
                <a href={`mailto:${site.email}`} className="link-underline break-all hover:text-fg">
                  {site.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <FiPhone aria-hidden="true" className="shrink-0 text-primary-text" />
                <a href={`tel:${site.phone.tel}`} className="link-underline hover:text-fg">
                  {site.phone.display}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <FaWhatsapp aria-hidden="true" className="shrink-0 text-primary-text" />
                <a href={site.whatsapp.href} target="_blank" rel="noopener noreferrer" className="link-underline hover:text-fg">
                  {site.whatsapp.display} (WhatsApp)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-line pt-6 text-xs text-subtle sm:flex-row">
          <p>&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>Built with Next.js, Tailwind CSS &amp; Framer Motion</p>
        </div>
      </Container>
    </footer>
  );
}
