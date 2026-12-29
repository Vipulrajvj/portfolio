import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import { projects } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return { title: project ? `${project.title} | Vipul Raj` : "Vipul Raj" };
}

export default async function Project({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <main className="mx-auto min-h-screen max-w-2xl px-6 pb-24 pt-32">
      <Link href="/#work" className="text-sm font-semibold text-muted hover:text-brand">‹ All work</Link>
      <Reveal>
        <p className="mt-10 text-sm text-muted">{project.company}</p>
        <h1 className="mt-1 text-4xl font-extrabold sm:text-5xl">{project.title}</h1>
        <p className="mt-4 text-3xl font-extrabold text-brand">{project.metric}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <li key={t} className="rounded-full border border-line bg-card px-4 py-1 text-sm">{t}</li>
          ))}
        </ul>
      </Reveal>
      {[["The problem", project.problem], ["What I did", project.solution], ["The result", project.result]].map(([title, text], i) => (
        <Reveal key={title} delay={i * 0.15} className="mt-6 rounded-2xl border border-line bg-card p-6">
          <h2 className="font-bold">{title}</h2>
          <p className="mt-2 text-muted">{text}</p>
        </Reveal>
      ))}
    </main>
  );
}
