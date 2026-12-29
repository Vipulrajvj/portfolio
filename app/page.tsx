import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Briefcase, ChevronRight, Download, GraduationCap, Mail } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa6";
import Headline from "@/components/Headline";
import PitchTracker from "@/components/PitchTracker";
import Reveal from "@/components/Reveal";
import { jobs, profile, projects, stats } from "@/lib/data";
import { skills } from "@/lib/skills";
// Imported, not linked by URL, so replacing the file is never hidden by a cached copy.
import photo from "@/public/photo.jpg";
import ellucian from "@/public/logos/ellucian.png";
import lendingkart from "@/public/logos/lendingkart.png";
import wellsky from "@/public/logos/wellsky.png";

const logos: Record<string, typeof photo> = {
  WellSky: wellsky,
  "Lendingkart (Enterprise Minds)": lendingkart,
  Ellucian: ellucian,
};

const button = "shine group inline-flex items-center gap-2 rounded-lg border border-line px-6 py-3 font-semibold transition-shadow hover:border-brand hover:shadow-[0_0_24px_#4c8dff55]";
const arrow = <ChevronRight className="size-4 transition-transform group-hover:translate-x-1" />;

function Heading({ first, accent }: { first: string; accent: string }) {
  return (
    <h2 className="text-center text-4xl font-extrabold sm:text-5xl">
      {first} <span className="text-brand">{accent}</span>
    </h2>
  );
}

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-6">
      <section id="intro" className="flex min-h-screen flex-col items-center justify-center gap-10 pb-12 pt-28 text-center lg:flex-row-reverse lg:justify-between lg:text-left">
          <div className="group relative mb-4 w-64 shrink-0 sm:w-80 lg:w-[380px]">
            <div aria-hidden="true" className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-brand to-violet-500 opacity-25 blur-2xl transition-opacity group-hover:opacity-50" />
            <div className="photo-frame relative rounded-[1.75rem] p-[2px]">
              <div className="rounded-[calc(1.75rem-2px)] bg-card p-2">
                <div className="relative aspect-square overflow-hidden rounded-[1.25rem]">
                  <Image src={photo} alt={profile.name} fill sizes="(min-width: 1024px) 380px, 320px" className="object-cover transition-transform duration-700 group-hover:scale-105" preload />
                </div>
              </div>
            </div>
            <p className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-line bg-card px-4 py-2 text-xs font-semibold shadow-lg shadow-black/50">
              <span className="size-2 rounded-full bg-brand" />
              Software Engineer at WellSky
            </p>
          </div>
        <div className="flex flex-col items-center lg:items-start">
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.14em]">Based in Bengaluru</p>
          <h1 className="name text-6xl font-extrabold leading-none tracking-tight sm:text-8xl">{profile.name}</h1>
          <Headline />
          <p className="mt-5 max-w-[52ch] text-lg text-muted">
            Software engineer with 4 years of experience in Java and Spring Boot. At WellSky, I build microservices for a
            healthcare platform handling ~69M transactions a day. I’ve also worked in fintech and edtech, on event-driven
            systems and payment integrations.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-5 lg:justify-start">
            <Link href="/#experience" className={button}>See my experience {arrow}</Link>
            <a href={profile.cv} className="inline-flex items-center gap-2 font-semibold hover:text-brand">
              <Download className="size-5 text-brand" /> Download CV
            </a>
          </div>
        </div>
      </section>

      <section id="experience" className="scroll-mt-10 py-24">
        <Heading first="My" accent="experience" />
        <Reveal>
          <dl className="mt-10 flex flex-wrap justify-center gap-10 text-center sm:gap-14">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse">
                <dt className="text-sm text-muted">{s.label}</dt>
                <dd className="text-4xl font-extrabold">{s.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <ul className="mx-auto mt-12 grid max-w-3xl gap-4">
          {jobs.map((j) => {
            const Icon = j.type === "education" ? GraduationCap : Briefcase;
            const logo = logos[j.company];
            return (
              <li key={j.company}>
                <Reveal className="flex gap-4 rounded-2xl border border-line bg-card p-5 transition-colors hover:border-brand sm:p-6">
                  <span className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-xl bg-brand/15 text-brand">
                    {logo ? <Image src={logo} alt="" width={48} height={48} className="size-full" /> : <Icon className="size-6" />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-lg font-bold">{j.role}</h3>
                      {j.domain && <span className="shrink-0 rounded-full bg-brand/15 px-3 py-1 text-xs font-semibold text-brand">{j.domain}</span>}
                    </div>
                    <p className="text-sm font-semibold text-brand">{j.company}</p>
                    <p className="text-sm text-muted">{j.when}</p>
                    {j.points.length > 0 && (
                      <ul className="mt-3 list-disc pl-4 text-sm text-muted">
                        {j.points.map((point) => <li key={point}>{point}</li>)}
                      </ul>
                    )}
                    {j.tags.length > 0 && (
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {j.tags.map((t) => <li key={t} className="rounded-md border border-line px-2.5 py-0.5 text-xs">{t}</li>)}
                      </ul>
                    )}
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </section>

      <section id="skills" className="scroll-mt-10 py-24">
        <Heading first="Current" accent="technologies" />
        <p className="mx-auto mt-5 max-w-[58ch] text-center text-muted">
          What I use to build microservices and event-driven systems.
        </p>
        <ul className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {skills.map(({ name, note, icon: Icon, color }, i) => (
            <li key={name}>
              <Reveal delay={(i % 4) * 0.08} className="flex h-full items-center gap-3 rounded-xl bg-card p-2.5 transition hover:-translate-y-1">
                <span className="grid size-12 shrink-0 place-items-center rounded-lg sm:size-14" style={{ color, backgroundColor: color + "26" }}>
                  <Icon className="size-7 sm:size-8" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold sm:text-base">{name}</span>
                  <span className="block text-xs text-muted">{note}</span>
                </span>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section id="work" className="scroll-mt-10 py-24">
        <Heading first="Selected" accent="work" />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 0.1} className="h-full">
              <Link href={`/work/${p.slug}`} className="group flex h-full flex-col rounded-2xl border border-line bg-card p-6 transition hover:-translate-y-1 hover:border-brand">
                <strong className="text-xl text-brand">{p.metric}</strong>
                <h3 className="mt-2 font-bold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted">{p.summary}</p>
                <div className="mt-auto flex items-end justify-between pt-5">
                  <span className="text-xs font-semibold text-muted">{p.company}</span>
                  <span className="grid size-10 place-items-center rounded-lg bg-brand text-ink transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">
                    <ArrowUpRight className="size-5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="contact" className="scroll-mt-10 py-24 text-center">
        <p aria-hidden="true" className="goal-badge mx-auto mb-5 w-fit rounded-full border border-brand bg-[#034694] px-8 py-2 text-3xl font-extrabold italic sm:text-4xl">
          GOAL!
        </p>
        <Heading first="Let's" accent="talk" />
        <p className="mt-5 text-muted">The quickest way to reach me is email.</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
          <a id="email-me" href={`mailto:${profile.email}`} className={button}><Mail className="size-4" /> Email me {arrow}</a>
          <a href={profile.linkedin} target="_blank" rel="noopener" className="inline-flex items-center gap-2 font-semibold hover:text-brand"><FaLinkedinIn className="text-brand" /> LinkedIn</a>
        </div>
      </section>
      <PitchTracker />
    </main>
  );
}
