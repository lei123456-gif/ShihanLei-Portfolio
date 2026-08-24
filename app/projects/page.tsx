import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { projects } from "@/data/site";

export const metadata = { title: "Projects" };
export default function ProjectsPage() {
  return <PageShell title="Projects" intro="真实上线的产品与仍在生长的科研实践，都在这里留下过程和证据。">
    <div className="project-index">{projects.map(project => <article key={project.slug}><span>{project.status}</span><h2>{project.title}</h2><p>{project.subtitle}</p><p>{project.description}</p><div className="tag-row">{project.technologies.map(t => <b key={t}>{t}</b>)}</div><Link className="text-link" href={project.slug === "startrace" ? "/projects/startrace" : "/research"}>查看项目 <span>→</span></Link></article>)}</div>
  </PageShell>;
}
