import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { ProjectImage } from "./Frames";
import { StatusBadge, Tag, buttonStyles } from "./ui";

export default function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
	return (
		<article
			aria-labelledby={`${project.slug}-title`}
			className="grid gap-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 md:grid-cols-[1.25fr_1fr]"
		>
			<div>
				<div className="flex flex-wrap items-center gap-3">
					<h3 id={`${project.slug}-title`} className="text-2xl font-bold text-slate-900">
						{project.name}
					</h3>
					<StatusBadge>{project.status}</StatusBadge>
				</div>
				<p className="mt-1 text-sm text-slate-500">
					{project.role} · {project.period}
				</p>

				<p className="mt-4 leading-relaxed text-slate-700">{project.summary}</p>

				<dl className="mt-6 grid grid-cols-2 gap-4 border-y border-slate-200 py-4 sm:grid-cols-4">
					{project.metrics.map((m) => (
						<div key={m.label}>
							<dt className="sr-only">{m.label}</dt>
							<dd>
								<span className="block text-lg font-bold whitespace-nowrap text-slate-900">{m.value}</span>
								<span className="block text-xs leading-snug text-slate-500">{m.label}</span>
							</dd>
						</div>
					))}
				</dl>

				<ul className="mt-6 grid gap-2 text-[15px] leading-relaxed text-slate-700">
					{project.keyPoints.map((point) => (
						<li key={point} className="flex gap-2.5">
							<span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-blue-600" />
							{point}
						</li>
					))}
				</ul>

				<ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Tech stack">
					{project.stack.slice(0, 8).map((s) => (
						<Tag key={s}>{s}</Tag>
					))}
				</ul>

				<div className="mt-8 flex flex-wrap gap-3">
					<Link href={`/work/${project.slug}`} className={buttonStyles.primary}>
						Read the case study
						<ArrowRight className="size-4" aria-hidden="true" />
					</Link>
					{project.links.map((l) => (
						<a
							key={l.href}
							href={l.href}
							target="_blank"
							rel="noopener noreferrer"
							className={buttonStyles.secondary}
						>
							{l.label}
							<ArrowUpRight className="size-4" aria-hidden="true" />
						</a>
					))}
				</div>
			</div>

			<ProjectImage project={project} priority={priority} className="md:self-start" />
		</article>
	);
}
