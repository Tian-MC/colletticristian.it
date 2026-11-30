"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState, type ReactNode } from "react";
import { ButtonArrow, WhatsAppIcon } from "@/components/brand";
import { EASE, Reveal } from "@/components/motion";
import { site } from "@/content/site";
import type { Dictionary } from "@/content/types";
import { SectionIntro } from "./section-intro";

type ContactProps = {
  t: Dictionary["contact"];
  id: string;
  info: Dictionary["contactInfo"];
  whatsappHref: string;
};

export function Contact({ t, id, info, whatsappHref }: ContactProps) {
  return (
    <section id={id} tabIndex={-1} className="relative py-20 md:py-24">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-10">
        <SectionIntro
          eyebrow={t.eyebrow}
          title={t.title}
          lead={t.lead}
          className="lg:col-span-5"
          titleClassName="lg:text-[clamp(2.4rem,4.4vw,4.2rem)]"
        />

        <ul className="border-t border-line lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:self-center">
          <ContactRow
            href={whatsappHref}
            external
            icon={<WhatsAppIcon className="size-[1.3rem]" />}
            label="WhatsApp"
            value={site.whatsappDisplay}
            hint={t.whatsappHint}
            delay={0}
          />
          <ContactRow
            href={`mailto:${site.email}`}
            icon={<MailIcon />}
            label="Email"
            value={site.email}
            hint={t.emailHint}
            delay={0.08}
            copy={site.email}
            copyLabels={{ copy: t.copy, copied: t.copied, copyLabel: t.copyLabel, copiedLabel: t.copiedLabel }}
          />
          <ContactRow
            href={site.phoneHref}
            icon={<PhoneIcon />}
            label={t.phoneLabel}
            value={site.phoneDisplay}
            hint={info.hours}
            delay={0.16}
          />
        </ul>

        <Reveal delay={0.2} className="flex items-start gap-4 self-start rounded-2xl border border-line bg-surface/60 p-5 backdrop-blur-sm lg:col-span-5 lg:row-start-2">
          <span className="relative mt-1 flex size-2.5 shrink-0">
            <span className="absolute inset-0 rounded-full bg-violet [animation:soft-pulse_2.4s_ease-out_infinite]" />
            <span className="relative size-2.5 rounded-full bg-violet" />
          </span>
          <p className="text-[0.95rem] leading-relaxed text-ink-soft">
            <span className="font-medium text-ink">{info.responseNote}</span> {t.weekendNote}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function ContactRow({
  href,
  icon,
  label,
  value,
  hint,
  delay,
  external,
  copy,
  copyLabels,
}: {
  href: string;
  icon: ReactNode;
  label: string;
  value: string;
  hint: string;
  delay: number;
  external?: boolean;
  copy?: string;
  copyLabels?: { copy: string; copied: string; copyLabel: string; copiedLabel: string };
}) {
  const [copied, setCopied] = useState(false);

  async function onCopy() {
    if (!copy) return;
    try {
      await navigator.clipboard.writeText(copy);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard non disponibile */
    }
  }

  return (
    <motion.li
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
      className="group relative border-b border-line"
    >
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="relative isolate flex items-center gap-5 overflow-hidden rounded-2xl py-7 pr-14 pl-1 md:gap-6 md:py-9 md:pl-4"
      >
        <span
          aria-hidden
          className="absolute inset-0 -z-10 origin-left scale-x-0 rounded-2xl bg-violet-soft/60 transition-transform duration-700 ease-silk group-hover:scale-x-100 group-focus-within:scale-x-100"
        />
        <span className="grid size-12 shrink-0 place-items-center md:size-14 rounded-full border border-line bg-surface text-violet transition-[background-color,color,border-color] duration-500 group-hover:border-transparent group-hover:bg-cta group-hover:text-on-cta">
          {icon}
        </span>
        <span className="flex min-w-0 flex-1 flex-col sm:grid sm:grid-cols-[auto_minmax(0,1fr)] sm:items-baseline sm:gap-x-3">
          <span className="font-display text-2xl tracking-[-0.01em] text-ink md:text-[2rem]">{label}</span>
          <span className="mt-1 block min-w-0 truncate text-ink-soft sm:col-span-2 sm:row-start-2 md:text-lg">{value}</span>
          <span className="mt-0.5 block text-sm text-ink-faint sm:col-start-2 sm:row-start-1 sm:mt-0">{hint}</span>
        </span>
        <ButtonArrow direction="up-right" className="absolute right-4 size-5 md:right-5 text-violet [&_svg]:size-5" />
      </a>
      {copy && (
        <button
          type="button"
          onClick={onCopy}
          aria-label={copied ? copyLabels?.copiedLabel : copyLabels?.copyLabel}
          className="absolute top-1/2 right-12 hidden md:right-14 -translate-y-1/2 rounded-full border border-line bg-surface px-3 py-1 text-xs text-ink-soft opacity-0 transition-[opacity,color,border-color] duration-300 group-hover:opacity-100 hover:border-violet/40 hover:text-ink focus-visible:opacity-100 md:block"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={copied ? "ok" : "copy"}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className="block"
            >
              {copied ? copyLabels?.copied : copyLabels?.copy}
            </motion.span>
          </AnimatePresence>
        </button>
      )}
    </motion.li>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-[1.3rem]" fill="none" aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="1.6" />
      <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-[1.3rem]" fill="none" aria-hidden>
      <path
        d="M6.6 3.5h2.2l1.5 4-2 1.3a11 11 0 0 0 6.9 6.9l1.3-2 4 1.5v2.2a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}
