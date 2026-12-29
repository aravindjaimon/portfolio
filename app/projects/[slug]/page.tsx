import { notFound } from "next/navigation";
import Link from "next/link";
import { getProjectBySlug, getAllProjectSlugs, projects } from "@/lib/data";
import { siteConfig } from "@/lib/config";
import { BlogContent } from "@/components/blog";
import { DotFigure } from "@/components/dots/dot-figure";
import { projectDiagrams } from "@/lib/dots";
import type { Metadata } from "next";

const { baseUrl, email } = siteConfig;

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  const description = project.summary.trim();
  return {
    title: `${project.title} | Case Study | Aravind Jaimon`,
    description,
    keywords: [...project.stack, project.industry, "case study", "portfolio"],
    openGraph: {
      title: `${project.title} - Case Study`,
      description,
      type: "article",
      url: `${baseUrl}/projects/${slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} - Case Study`,
      description,
    },
    alternates: {
      canonical: `${baseUrl}/projects/${slug}`,
    },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const { shape, narrow, labels } = projectDiagrams[project.glyph];
  const facts = [
    ["Industry", project.industry],
    ["My role", project.role],
    ["Time", project.timeline],
    ["Team", project.teamSize],
  ].filter(([, value]) => value);

  return (
    <main id="main-content" className="case">
      <div className={narrow ? "case-top" : "case-top case-split"}>
        <header>
          <p className="muted text-lg font-semibold">{project.title}</p>
          <h1 className="display">{project.headline}</h1>
          <p className="lead">{project.summary}</p>
        </header>

        <DotFigure shape={shape} narrow={narrow} labels={labels} />
      </div>

      <dl className="case-facts">
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <div className="case-body">
        <BlogContent code={project.content} />
        <h2 className="display text-2xl sm:text-3xl mt-14 mb-5">Built with</h2>
        <p className="text-[1.075rem]">{project.stack.join(", ")}</p>
      </div>

      <nav className="case-next" aria-label="Next steps">
        <Link href={`/projects/${next.slug}`} className="display">
          <span>Next project</span>
          {next.headline}
        </Link>
        <p className="actions">
          <a href={`mailto:${email}`} className="btn">
            Email me
          </a>
          <Link href="/#work" className="link">
            See all my work
          </Link>
        </p>
      </nav>
    </main>
  );
}
