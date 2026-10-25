"use client";

import Image from "next/image";
import { FiArrowRight, FiDownload, FiGithub, FiLinkedin, FiChevronDown } from "react-icons/fi";
import { FaReact, FaNodeJs } from "react-icons/fa";
import { SiNextdotjs, SiMongodb, SiTailwindcss, SiExpress } from "react-icons/si";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Typewriter } from "@/components/animations/Typewriter";
import { Magnetic } from "@/components/animations/Magnetic";
import { track } from "@/lib/analytics";
import { useMotionPrefs } from "@/hooks/useMotionPrefs";
import { site } from "@/lib/site";
import profile from "@/assets/profile/ashik.jpg";

const FLOATERS = [
  { Icon: FaReact, cls: "-left-4 top-8 text-sky-400", delay: "0s" },
  { Icon: SiNextdotjs, cls: "-right-2 top-2 text-fg", delay: "-1.2s" },
  { Icon: FaNodeJs, cls: "-left-6 bottom-20 text-emerald-500", delay: "-2.4s" },
  { Icon: SiMongodb, cls: "-right-5 bottom-28 text-green-500", delay: "-3.6s" },
  { Icon: SiTailwindcss, cls: "left-10 -bottom-3 text-cyan-400 hidden sm:grid", delay: "-4.8s" },
  { Icon: SiExpress, cls: "right-12 -top-5 text-subtle hidden sm:grid", delay: "-0.6s" },
];

// Entrance is pure CSS (starts at first paint, no hydration wait). `slide` keeps the
// element fully opaque so the LCP text is never hidden; reduced motion is handled globally.
const delay = (i) => ({ animationDelay: `${0.1 + i * 0.1}s` });

export function Hero() {
  const { lite } = useMotionPrefs();

  return (
    <section id="home" aria-labelledby="hero-title" className="relative flex min-h-svh items-center pb-16 pt-28 sm:pt-32">
      <Container className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="text-center lg:text-left">
          <div style={delay(0)} className="hero-in">
            <StatusBadge />
          </div>

          <p style={delay(1)} className="hero-in mt-8 text-sm font-semibold uppercase tracking-[0.3em] text-primary-text">
            Hello, I&apos;m
          </p>

          <h1 id="hero-title" className="mt-3 font-display text-display font-extrabold tracking-tight">
            <span className="block">Ashik</span>
            <span className="text-gradient text-gradient-animate block">Mridha</span>
          </h1>

          <p style={delay(2)} className="hero-in mt-6 min-h-9 font-display text-xl font-semibold text-fg sm:text-2xl lg:text-3xl">
            <Typewriter words={site.roles} className="text-accent-text" />
          </p>

          <p style={delay(3)} className="hero-slide mx-auto mt-5 max-w-xl text-base leading-8 text-muted sm:text-lg lg:mx-0">
            {site.summary}
          </p>

          <div style={delay(4)} className="hero-in mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <Magnetic>
              <Button href="#projects" size="lg" icon={<FiArrowRight aria-hidden="true" />} className="flex-row-reverse">
                View my work
              </Button>
            </Magnetic>
            <Magnetic>
              <Button href="#contact" variant="secondary" size="lg">
                Let&apos;s connect
              </Button>
            </Magnetic>
            <Button
              href={site.resume.viewUrl}
              variant="ghost"
              size="lg"
              icon={<FiDownload aria-hidden="true" />}
              onClick={() => track("Resume", { action: "view", source: "hero" })}
            >
              View CV<span className="sr-only"> (opens in a new tab)</span>
            </Button>
          </div>

          <ul aria-label="Social links" style={delay(5)} className="hero-in mt-8 flex items-center justify-center gap-3 lg:justify-start">
            {[
              { label: "GitHub", href: site.social.github, Icon: FiGithub },
              { label: "LinkedIn", href: site.social.linkedin, Icon: FiLinkedin },
            ].map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="glass grid h-11 w-11 place-items-center rounded-full text-muted transition-all hover:-translate-y-1 hover:text-primary-text"
                >
                  <Icon aria-hidden="true" size={18} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-pop relative mx-auto w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[420px]">
          <div className="absolute -inset-6 rounded-full bg-gradient-to-br from-primary/40 via-primary-2/20 to-accent/30 opacity-70 blur-3xl" aria-hidden="true" />
          <div className="gradient-border glass relative aspect-square overflow-hidden rounded-[2rem] p-2">
            <Image
              src={profile}
              alt="Portrait of Ashik Mridha"
              priority
              placeholder="blur"
              sizes="(max-width: 640px) 300px, 420px"
              className="h-full w-full rounded-3xl object-cover"
            />
          </div>

          {!lite &&
            FLOATERS.map(({ Icon, cls, delay: d }, i) => (
              <span
                key={i}
                aria-hidden="true"
                style={{ animationDelay: d }}
                className={`animate-float glass absolute grid h-12 w-12 place-items-center rounded-2xl ${cls}`}
              >
                <Icon size={22} />
              </span>
            ))}

          <div className="glass absolute -bottom-5 left-1/2 w-[85%] -translate-x-1/2 rounded-2xl px-4 py-3 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-subtle">Current role</p>
            <p className="font-display text-sm font-bold">{site.roles[0]}</p>
          </div>
        </div>
      </Container>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs uppercase tracking-[0.3em] text-subtle hover:text-fg lg:flex"
      >
        Scroll
        <span className="animate-bob">
          <FiChevronDown aria-hidden="true" size={18} />
        </span>
      </a>
    </section>
  );
}
