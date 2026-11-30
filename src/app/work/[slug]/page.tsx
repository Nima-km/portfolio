import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PhoneScreen, Screenshot } from "@/components/Frames";
import { Container, StatusBadge, Tag, buttonStyles } from "@/components/ui";
import { getProject, projects } from "@/content/projects";

export const dynamicParams = false;

export function generateStaticParams() {
	return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/work/[slug]">): Promise<Metadata> {
	const { slug } = await props.params;
	const project = getProject(slug);
	if (!project) return {};
	return {
		title: `${project.name} case study`,
		description: project.summary,
		openGraph: { title: `${project.name} — ${project.tagline}`, description: project.summary },
	};
}

function Heading({ children }: { children: React.ReactNode }) {
	return <h2 className="mb-5 text-xl font-bold text-slate-900 sm:text-2xl">{children}</h2>;
}

export default async function CaseStudy(props: PageProps<"/work/[slug]">) {
	const { slug } = await props.params;
	const project = getProject(slug);
	if (!project) notFound();

	const index = projects.findIndex((p) => p.slug === project.slug);
	const next = projects[(index + 1) % projects.length];
	const isPhone = project.cover.kind === "phone";

	return (
		<article>
			{/* Header */}
			<header className="border-b border-slate-200 bg-slate-50 py-12 sm:py-16">
				<Container>
					<Link
						href="/#projects"
						className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900"
					>
						<ArrowLeft className="size-4" aria-hidden="true" />
						All projects
					</Link>

					<div className="mt-6 flex flex-wrap items-center gap-3">
						<h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{project.name}</h1>
						<StatusBadge>{project.status}</StatusBadge>
					</div>
					<p className="mt-2 text-lg text-slate-600">{project.tagline}</p>

					<dl className="mt-8 grid gap-5 text-sm sm:grid-cols-3">
						<div>
							<dt className="font-semibold text-slate-900">Role</dt>
							<dd className="mt-1 text-slate-600">{project.role}</dd>
						</div>
						<div>
							<dt className="font-semibold text-slate-900">Team</dt>
							<dd className="mt-1 text-slate-600">{project.team}</dd>
						</div>
						<div>
							<dt className="font-semibold text-slate-900">Timeline</dt>
							<dd className="mt-1 text-slate-600">{project.period}</dd>
						</div>
					</dl>

					{project.links.length > 0 && (
						<div className="mt-8 flex flex-wrap gap-3">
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
					)}
				</Container>
			</header>

			<Container className="py-12 sm:py-16">
				{/* Key numbers */}
				<dl className="grid grid-cols-2 gap-4 md:grid-cols-4">
					{project.metrics.map((m) => (
						<div key={m.label} className="rounded-lg border border-slate-200 p-4">
							<dt className="sr-only">{m.label}</dt>
							<dd>
								<span className="block text-xl font-bold whitespace-nowrap text-slate-900 sm:text-2xl">
									{m.value}
								</span>
								<span className="mt-1 block text-sm text-slate-500">{m.label}</span>
							</dd>
						</div>
					))}
				</dl>

				{/* Overview, with the phone beside it for mobile projects */}
				<section className="mt-14">
					<div className={isPhone ? "grid items-start gap-10 md:grid-cols-[1fr_15rem]" : ""}>
						<div className="max-w-3xl">
							<Heading>Overview</Heading>
							<div className="grid gap-4 leading-relaxed text-slate-700">
								<p>{project.summary}</p>
								{project.context.map((p) => (
									<p key={p}>{p}</p>
								))}
							</div>
						</div>
						{isPhone && (
							<div className="mx-auto w-56 md:w-full">
								<PhoneScreen shot={project.cover} animated={project.cover.animated} />
							</div>
						)}
					</div>
					{project.banner && (
						<figure className="mt-10 hidden rounded-lg bg-slate-100 p-5 sm:block">
							<Screenshot shot={project.banner} sizes="(min-width: 1024px) 960px, 100vw" priority />
						</figure>
					)}
				</section>

				{/* Highlights */}
				<section className="mt-14">
					<Heading>What I built</Heading>
					<div className="grid gap-5">
						{project.highlights.map((h) => (
							<div key={h.title} className="rounded-xl border border-slate-200 p-6">
								<h3 className="text-lg font-bold text-slate-900">{h.title}</h3>
								<div className="mt-3 grid gap-3 leading-relaxed text-slate-700">
									{h.body.map((para) => (
										<p key={para}>{para}</p>
									))}
								</div>
								{h.points && (
									<ul className="mt-4 grid list-disc gap-1.5 pl-5 text-[15px] text-slate-700 marker:text-blue-600">
										{h.points.map((pt) => (
											<li key={pt}>{pt}</li>
										))}
									</ul>
								)}
							</div>
						))}
					</div>
				</section>

				{project.results && (
					<section className="mt-14">
						<Heading>Measured results</Heading>
						<div className="overflow-x-auto rounded-xl border border-slate-200">
							<table className="w-full text-left text-sm">
								<thead className="bg-slate-50 text-slate-600">
									<tr>
										<th scope="col" className="px-4 py-3 font-semibold">Measure</th>
										<th scope="col" className="px-4 py-3 text-right font-semibold">Before</th>
										<th scope="col" className="px-4 py-3 text-right font-semibold">After</th>
										<th scope="col" className="hidden px-4 py-3 font-semibold sm:table-cell">How</th>
									</tr>
								</thead>
								<tbody>
									{project.results.rows.map((r) => (
										<tr key={r.measure} className="border-t border-slate-200">
											<th scope="row" className="px-4 py-3 font-medium whitespace-nowrap text-slate-900">
												{r.measure}
											</th>
											<td className="px-4 py-3 text-right whitespace-nowrap text-slate-500">{r.before}</td>
											<td className="px-4 py-3 text-right font-semibold whitespace-nowrap text-slate-900">
												{r.after}
											</td>
											<td className="hidden px-4 py-3 text-slate-500 sm:table-cell">{r.note}</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
						<p className="mt-3 text-sm text-slate-500">{project.results.caption}</p>
					</section>
				)}

				{project.gallery && (
					<section className="mt-14">
						<Heading>Screens</Heading>
						<figure>
							<div className="grid gap-5 rounded-lg bg-slate-100 p-5 sm:grid-cols-[0.9fr_1.6fr] sm:items-center">
								<Screenshot shot={project.cover} sizes="(min-width: 640px) 360px, 100vw" />
								{project.gallery.shots.map((s) => (
									<Screenshot key={s.src} shot={s} sizes="(min-width: 640px) 560px, 100vw" />
								))}
							</div>
							<figcaption className="mt-3 text-sm text-slate-500">{project.gallery.caption}</figcaption>
						</figure>
					</section>
				)}

				{project.lessons && (
					<section className="mt-14">
						<Heading>{project.lessons.title}</Heading>
						<p className="-mt-2 mb-5 text-slate-600">{project.lessons.intro}</p>
						<div className="grid gap-4 md:grid-cols-2">
							{project.lessons.items.map((l) => (
								<div key={l.what} className="rounded-xl border border-slate-200 p-5">
									<p className="font-semibold text-slate-900">{l.what}</p>
									<p className="mt-2 text-[15px] leading-relaxed text-slate-600">{l.change}</p>
								</div>
							))}
						</div>
					</section>
				)}

				<section className="mt-14">
					<Heading>Tech stack</Heading>
					<ul className="flex flex-wrap gap-2">
						{project.stack.map((s) => (
							<Tag key={s}>{s}</Tag>
						))}
					</ul>
				</section>

				<nav
					aria-label="More projects"
					className="mt-16 flex flex-col gap-4 border-t border-slate-200 pt-8 sm:flex-row sm:items-center sm:justify-between"
				>
					<Link href="/#projects" className={buttonStyles.secondary}>
						<ArrowLeft className="size-4" aria-hidden="true" />
						All projects
					</Link>
					<Link href={`/work/${next.slug}`} className={buttonStyles.primary}>
						Next: {next.name}
						<ArrowRight className="size-4" aria-hidden="true" />
					</Link>
				</nav>
			</Container>
		</article>
	);
}
