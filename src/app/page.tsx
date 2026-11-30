import Link from "next/link";
import { ArrowRight, FileText, Mail } from "lucide-react";
import ProjectCard from "@/components/ProjectCard";
import { Container, GitHubIcon, LinkedInIcon, SectionTitle, buttonStyles } from "@/components/ui";
import { education, experience, profile, skills } from "@/content/profile";
import { projects } from "@/content/projects";

export default function Home() {
	return (
		<>
			<Hero />
			<Projects />
			<Experience />
			<Skills />
			<About />
			<Contact />
		</>
	);
}

function Hero() {
	return (
		<section aria-labelledby="hero-title" className="border-b border-slate-200 bg-slate-50 py-16 sm:py-20">
			<Container className="text-center">
				<h1 id="hero-title" className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
					{profile.name}
				</h1>
				<p className="mt-3 text-lg font-medium text-blue-600 sm:text-xl">{profile.role}</p>
				<p className="mx-auto mt-5 max-w-2xl leading-relaxed text-slate-600 sm:text-lg">{profile.intro}</p>
				<div className="mt-8 flex flex-wrap justify-center gap-3">
					<Link href="/#projects" className={buttonStyles.primary}>
						View projects
						<ArrowRight className="size-4" aria-hidden="true" />
					</Link>
					<a href={profile.resume} target="_blank" rel="noopener noreferrer" className={buttonStyles.secondary}>
						<FileText className="size-4" aria-hidden="true" />
						Resume
					</a>
					<div className="flex gap-3">
						<a
							href={profile.github}
							target="_blank"
							rel="noopener noreferrer"
							aria-label="GitHub"
							className={buttonStyles.secondary}
						>
							<GitHubIcon className="size-4" />
						</a>
						<a
							href={profile.linkedin}
							target="_blank"
							rel="noopener noreferrer"
							aria-label="LinkedIn"
							className={buttonStyles.secondary}
						>
							<LinkedInIcon className="size-4" />
						</a>
					</div>
				</div>
			</Container>
		</section>
	);
}

function Projects() {
	return (
		<section id="projects" aria-labelledby="projects-title" className="py-16 sm:py-20">
			<Container>
				<SectionTitle id="projects-title">Projects</SectionTitle>
				<div className="grid gap-8">
					{projects.map((project, i) => (
						<ProjectCard key={project.slug} project={project} priority={i === 0} />
					))}
				</div>
			</Container>
		</section>
	);
}

function Experience() {
	return (
		<section
			id="experience"
			aria-labelledby="experience-title"
			className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20"
		>
			<Container>
				<SectionTitle id="experience-title">Experience</SectionTitle>
				<ol className="grid gap-6">
					{experience.map((job) => (
						<li
							key={`${job.company}-${job.start}`}
							className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
						>
							<div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
								<h3 className="text-lg font-bold text-slate-900">
									{job.role} <span className="font-medium text-slate-500">· {job.company}</span>
								</h3>
								<p className="shrink-0 text-sm text-slate-500">
									{job.start} – {job.end}
								</p>
							</div>
							<p className="text-sm text-slate-500">{job.location}</p>
							<ul className="mt-4 grid list-disc gap-1.5 pl-5 text-[15px] leading-relaxed text-slate-700 marker:text-slate-400">
								{job.bullets.map((b) => (
									<li key={b}>{b}</li>
								))}
							</ul>
							{job.caseStudy && (
								<Link
									href={`/work/${job.caseStudy}`}
									className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700"
								>
									Read the case study
									<ArrowRight className="size-3.5" aria-hidden="true" />
								</Link>
							)}
						</li>
					))}
					<li className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
						<div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
							<h3 className="text-lg font-bold text-slate-900">{education.school}</h3>
							<p className="shrink-0 text-sm text-slate-500">
								{education.start} – {education.end}
							</p>
						</div>
						<p className="mt-1 text-[15px] text-slate-700">{education.program}</p>
					</li>
				</ol>
			</Container>
		</section>
	);
}

function Skills() {
	return (
		<section id="skills" aria-labelledby="skills-title" className="py-16 sm:py-20">
			<Container>
				<SectionTitle id="skills-title">Skills</SectionTitle>
				<dl className="grid gap-4 sm:grid-cols-2">
					{skills.map((s) => (
						<div key={s.group} className="rounded-xl border border-slate-200 p-5">
							<dt className="text-sm font-semibold text-slate-900">{s.group}</dt>
							<dd className="mt-1.5 text-[15px] leading-relaxed text-slate-600">{s.items.join(", ")}</dd>
						</div>
					))}
				</dl>
			</Container>
		</section>
	);
}

function About() {
	return (
		<section
			id="about"
			aria-labelledby="about-title"
			className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20"
		>
			<Container>
				<SectionTitle id="about-title">About</SectionTitle>
				<div className="grid max-w-3xl gap-4 leading-relaxed text-slate-700 sm:text-lg">
					<p>
						I studied Computational Mathematics at the University of Waterloo, and I like knowing how things work
						under the hood. That habit shows up in how I build: I measure before I optimize, write the spec before
						the code, and when something goes wrong I add a guardrail so it can&apos;t happen the same way twice.
					</p>
					<p>
						Since 2025 I&apos;ve been a founding engineer at two companies, owning everything from the database
						schema and payment flows to the screens people actually use.
					</p>
				</div>
			</Container>
		</section>
	);
}

function Contact() {
	return (
		<section id="contact" aria-labelledby="contact-title" className="py-16 text-center sm:py-20">
			<Container>
				<h2 id="contact-title" className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
					Get in touch
				</h2>
				<p className="mx-auto mt-3 max-w-xl text-slate-600">
					Email is the fastest way to reach me. {profile.workStatus}, based in {profile.location}.
				</p>
				<div className="mt-8 flex flex-wrap justify-center gap-3">
					<a href={`mailto:${profile.email}`} className={buttonStyles.primary}>
						<Mail className="size-4" aria-hidden="true" />
						{profile.email}
					</a>
					<a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={buttonStyles.secondary}>
						<LinkedInIcon className="size-4" />
						LinkedIn
					</a>
					<a href={profile.github} target="_blank" rel="noopener noreferrer" className={buttonStyles.secondary}>
						<GitHubIcon className="size-4" />
						GitHub
					</a>
				</div>
			</Container>
		</section>
	);
}
