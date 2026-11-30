// Single source for everything about Nima that is not a case study.
// The resume PDF (public/Nima_Karimi_Resume.pdf) is the source of truth:
// when updating, copy wording from it rather than paraphrasing upward.

export const profile = {
	name: "Nima Karimi",
	role: "Founding Full-Stack Software Engineer",
	location: "New York, NY",
	workStatus: "U.S. Permanent Resident",
	email: "n.karimi206@gmail.com",
	github: "https://github.com/Nima-km",
	linkedin: "https://www.linkedin.com/in/nima-karimi/",
	resume: "/Nima_Karimi_Resume.pdf",
	intro:
		"I build web and mobile products end to end with TypeScript, React, Node.js and PostgreSQL. Most recently I took a multi-tenant shelter case-management platform from an empty repository to production in 13 weeks.",
	description:
		"Founding full-stack engineer. Took ShelterCaseLink, a multi-tenant shelter case-management platform, from an empty repository to production in 13 weeks, and built Macrolet, a nutrition app with creator payouts, end to end.",
};

export type Experience = {
	role: string;
	company: string;
	location: string;
	start: string;
	end: string;
	caseStudy?: string;
	bullets: string[];
};

export const experience: Experience[] = [
	{
		role: "Founding Full-Stack Software Engineer",
		company: "ShelterCaseLink",
		location: "Toronto, ON (Remote)",
		start: "Jul 2026",
		end: "Present",
		caseStudy: "sheltercaselink",
		bullets: [
			"Built a multi-tenant shelter case-management platform from an empty repository to production in 13 weeks (81-page Next.js app, 360 endpoints, 144-table PostgreSQL schema).",
			"Created role-based access control with 7 user roles and 44 permissions applied consistently across the API and user interface, with a 63-test suite verifying tenant isolation.",
			"Protected sensitive client records and uploaded documents with AES-256 encryption, removed personal details from logs and error reports, and added an audit trail for sensitive reads and core case-record changes.",
			"Integrated Stripe subscription billing and webhooks, Clerk authentication, and SSE realtime updates.",
			"Built a migration tool that moved a legacy system's clients, program enrollments, watchlist entries and notes into the new database.",
			"Delivered spec-first with an AI-assisted workflow: a written specification for each feature, with passing automated tests and a code review required before shipping.",
		],
	},
	{
		role: "Founding Full-Stack Software Engineer",
		company: "Macrolet Technologies",
		location: "Edison, NJ",
		start: "Mar 2025",
		end: "Jul 2026",
		caseStudy: "macrolet",
		bullets: [
			"Developed a mobile nutrition platform end to end, from Figma UI wireframes to 30+ core screens including onboarding, food logging, recipe creation and discovery, using React Native, Expo, and Django and Express REST APIs.",
			"Designed a payout model so liability is bounded by subscribers, implemented with Stripe Connect, idempotency keys and Postgres advisory locks, so re-running a payout never pays twice.",
			"Built a load-testing setup (k6, Docker, simulated 45 ms network delay each way, 2 GB test dataset) and cut median API browse response time by 67%.",
			"Implemented secure authentication and session management via Clerk with token-based access control.",
			"Wrote tests for 100% test coverage against a real database covering payments, refunds and webhooks; took user roles from signed login tokens and kept database errors and internal IDs out of API responses.",
		],
	},
	{
		role: "Academic Tutor",
		company: "Live Switchboard Inc.",
		location: "Waterloo, ON",
		start: "Feb 2024",
		end: "Jul 2024",
		bullets: [
			"Held one-on-one tutoring sessions for grade 9–12 students in computer science, linear algebra, calculus and physics.",
		],
	},
];

export const education = {
	school: "University of Waterloo",
	program: "Coursework toward degree, Computational Mathematics",
	start: "Sep 2020",
	end: "Jan 2025",
};

export const skills: { group: string; items: string[] }[] = [
	{ group: "Languages", items: ["TypeScript", "JavaScript", "SQL", "Python", "C++"] },
	{
		group: "Frontend",
		items: ["React", "Next.js", "React Native (Expo)", "TanStack Query", "Zustand"],
	},
	{
		group: "Backend",
		items: ["Node.js", "Express", "PostgreSQL", "Drizzle ORM", "Redis", "PgBouncer", "Zod", "REST", "SSE"],
	},
	{
		group: "Payments & auth",
		items: ["Stripe (Connect, subscriptions, webhooks)", "RevenueCat", "Clerk"],
	},
	{
		group: "Infra & testing",
		items: ["Docker", "GitHub Actions", "DigitalOcean", "Sentry", "Vitest", "k6"],
	},
	{
		group: "AI & automation",
		items: ["AI-assisted development", "Agentic workflows", "Claude Code", "GitHub Copilot", "DeepSeek"],
	},
];
