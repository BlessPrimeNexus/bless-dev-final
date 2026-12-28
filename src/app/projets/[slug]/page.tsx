import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/content";
import { ProjectDetail } from "@/components/ProjectDetail";

// Les applications ajoutées depuis le tableau de bord ont leur page sans nouveau déploiement.
export async function generateStaticParams() { return (await getContent()).projects.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = (await getContent()).projects.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: p.name, description: p.description.fr, alternates: { canonical: `/projets/${p.slug}` } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!(await getContent()).projects.some((x) => x.slug === slug)) notFound();
  return <ProjectDetail slug={slug} />;
}
