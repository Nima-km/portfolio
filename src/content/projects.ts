// Case-study content. Every figure here comes from the resume or from the
// verified project dossiers in the repository root; the resume wins on any
// conflict. Do not add numbers that are not in those sources.

export type Metric = { value: string; label: string };

export type Shot = {
	src: string;
	alt: string;
	width: number;
	height: number;
};

export type Highlight = {
	title: string;
	body: string[];
	points?: string[];
};

export type ResultRow = {
	measure: string;
	before: string;
	after: string;
	note?: string;
};

export type Project = {
	slug: string;
	name: string;
	tagline: string;
	summary: string;
	status: string;
	period: string;
	role: string;
	team: string;
	links: { label: string; href: string }[];
	metrics: Metric[];
	keyPoints: string[];
	stack: string[];
	cover: Shot & { kind: "panel" | "phone"; animated?: string };
	banner?: Shot;
	context: string[];
	highlights: Highlight[];
	results?: { caption: string; rows: ResultRow[] };
	gallery?: { caption: string; shots: Shot[] };
	lessons?: { title: string; intro: string; items: { what: string; change: string }[] };
};

export const projects: Project[] = [
	{
		slug: "sheltercaselink",
		name: "ShelterCaseLink",
		tagline: "Multi-tenant case management and operations for shelters",
		summary:
			"A SaaS platform for domestic-violence and emergency shelters: client records and casework, intake, beds and occupancy, incidents, watchlists, crisis calls, shift handover, programs, volunteers, reporting and billing, plus a separate operator console.",
		status: "In production",
		period: "Jul 2026 – Present",
		role: "Founding Full-Stack Software Engineer",
		team: "Worked with the product and design side and one other engineer, using an AI-assisted workflow.",
		links: [{ label: "sheltercaselink.com", href: "https://www.sheltercaselink.com/" }],
		metrics: [
			{ value: "13 weeks", label: "empty repository to production" },
			{ value: "360", label: "API endpoints" },
			{ value: "144", label: "PostgreSQL tables" },
			{ value: "7 × 44", label: "roles × permissions" },
		],
		keyPoints: [
			"Role-based access control with 7 roles and 44 permissions, kept in sync between the API and the UI by tests",
			"Tenant isolation enforced on every query and verified by a 63-test HTTP suite",
			"AES-256-GCM encryption for sensitive fields and uploaded documents; personal details scrubbed from logs and error reports",
			"Stripe billing, Clerk authentication, realtime updates over SSE, and a legacy data migration tool",
		],
		stack: [
			"TypeScript",
			"Next.js 16",
			"React 19",
			"TanStack Query",
			"Node.js",
			"Express 5",
			"PostgreSQL 17",
			"Drizzle ORM",
			"Clerk",
			"Stripe",
			"Resend",
			"Sentry",
			"DigitalOcean",
			"GitHub Actions",
		],
		cover: {
			kind: "panel",
			src: "/images/sheltercaselink/dashboard-occupancy.png",
			alt: "ShelterCaseLink occupancy panel: 6 of 9 beds occupied, 3 available, 5 on the waitlist.",
			width: 727,
			height: 433,
		},
		banner: {
			src: "/images/sheltercaselink/dashboard-stats.png",
			alt: "ShelterCaseLink dashboard showing current residents, open high-priority cases, available beds and the waitlist.",
			width: 2234,
			height: 266,
		},
		context: [
			"Shelters hold some of the most sensitive records there are, and most of them run on paper, whiteboards and spreadsheets. ShelterCaseLink replaces those with one shared record of every resident, bed and follow-up.",
			"I joined as the founding engineer and owned the first version of everything: the stack, the multi-tenant schema, the API boundary, authorization, the operator console, deployment and the release process. The product covers an 81-page web app for seven kinds of staff, from administrators and case workers to front-line staff and volunteers.",
		],
		highlights: [
			{
				title: "Tenant isolation, tested from the outside",
				body: [
					"Every query is scoped to an organization. Operational records are further scoped to a single shelter for the roles that work in one building, while case workers follow their clients across the organization: a deliberate, documented distinction.",
					"A 63-test suite enforces it over HTTP. Each case signs in as one organization and asks for a real record belonging to another: reads must return 404, writes must be refused, and list endpoints must never contain another tenant's rows.",
				],
			},
			{
				title: "Permissions defined once",
				body: [
					"Seven roles and 44 permissions live in a single matrix on the server and a mirror in the client. A cross-package test parses both and fails on any disagreement, which removed a whole class of “the button is visible but the API refuses” bugs and made least privilege auditable.",
				],
			},
			{
				title: "Sensitive data handled as sensitive",
				body: [
					"Identity and health numbers are encrypted at the field level with AES-256-GCM, with a fresh random IV per value, a versioned envelope, and a hard failure if the key is missing, so plaintext is never stored by accident. Uploaded documents are encrypted before they reach object storage.",
					"Logs and error reports go to services outside Canada, so nothing identifying is allowed to leave. Structured logs and Sentry events pass through a scrubber that strips names, contact details, identity numbers, addresses and free-text notes, and tests fail if any of them reaches a log line.",
					"Core case-record changes write an audit entry in the same transaction as the change itself, and reads of medical details, watchlist entries and incident participants are logged.",
				],
			},
			{
				title: "Integrations and migration",
				body: [
					"Stripe subscription billing and webhooks, Clerk authentication and invitations, Resend email, calendar feeds and realtime updates over server-sent events.",
					"A migration tool moved a legacy system's clients, program enrollments, watchlist entries and notes into the new schema, with a security review of the exporter and documented field mappings.",
				],
			},
			{
				title: "Spec-first delivery",
				body: [
					"Every feature started as a written specification, with the design prototype as the interface contract. Nothing shipped without passing automated tests and a code review, and QA reports from stakeholders and testers were triaged and fixed in rounds before they reached users.",
				],
				points: [
					"1,754 automated tests across the API, web app and operator console",
					"CI type-checks the backend and web app on every pull request",
					"81 pages and 47 ordered database migrations",
				],
			},
		],
		gallery: {
			caption: "Screens from a demo organization. No real shelter or client data is shown.",
			shots: [
				{
					src: "/images/sheltercaselink/dashboard-incidents.png",
					alt: "Recent incidents table with date, location, severity and status columns.",
					width: 1448,
					height: 333,
				},
			],
		},
	},
	{
		slug: "macrolet",
		name: "Macrolet",
		tagline: "Nutrition tracking with a creator revenue-share marketplace",
		summary:
			"A mobile nutrition app where people log meals, track weight against goals and subscribe for premium features, and where recipe creators are paid a share of subscription revenue in proportion to how often their recipes are logged.",
		status: "Pre-launch",
		period: "Mar 2025 – Jul 2026",
		role: "Founding Full-Stack Software Engineer",
		team: "Sole engineer. Visual design by a designer; I built the component library and every screen against it.",
		links: [],
		metrics: [
			{ value: "−67%", label: "median API browse response time" },
			{ value: "39h → 7.3s", label: "nightly scoring job" },
			{ value: "30+", label: "core screens" },
			{ value: "199", label: "backend tests" },
		],
		keyPoints: [
			"Creator payout model on Stripe Connect that can never pay twice (idempotency keys, Postgres advisory locks)",
			"Load-testing harness with k6, Docker and simulated network latency; cut median API browse time by 67%",
			"Nightly scoring job rewritten as set-based SQL, from about 39 hours to 7.3 seconds",
			"Offline-first React Native app with custom Skia charts and 30+ screens",
		],
		stack: [
			"React Native",
			"Expo",
			"TypeScript",
			"TanStack Query",
			"Zustand",
			"SQLite (Drizzle)",
			"Skia",
			"Express 5",
			"Django",
			"PostgreSQL",
			"PgBouncer",
			"Redis",
			"Zod",
			"Clerk",
			"Stripe Connect",
			"RevenueCat",
			"k6",
			"Docker",
		],
		cover: {
			kind: "phone",
			animated: "/images/macrolet/app-demo.webp",
			src: "/images/macrolet/app-poster.webp",
			alt: "Macrolet home screen showing daily calorie intake, macro progress bars and a weekly weight chart.",
			width: 480,
			height: 1030,
		},
		context: [
			"Macrolet pairs a food log with a marketplace: published recipes are discovered, logged and rated by other users, and their creators earn from subscription revenue. That makes it two hard products at once, an offline-first mobile app and a backend that moves money.",
			"I was the founding and sole engineer: architecture, API, mobile client, database, payments, deployment and testing. The backend began on Django and was rebuilt on Express 5 and TypeScript. The app is pre-launch and distributed internally.",
		],
		highlights: [
			{
				title: "A payout model that can't overspend",
				body: [
					"Creators accrue fractional credits. Each subscriber contributes at most one credit per period, split across the creators whose recipes they logged, so what the platform owes is bounded by subscriber count rather than by activity volume.",
					"Money is integer cents, rounded down once per creator per period. Transfers go out through Stripe Connect with idempotency keys under a Postgres advisory lock, and every run defaults to a dry run. In Stripe test mode I read the created transfer back and confirmed that re-running the payout created no second transfer.",
				],
			},
			{
				title: "Latency was round trips, not queries",
				body: [
					"Profiling showed each query cost about 181 ms through the connection pooler, two network round trips, while executing in 5.6 ms. Request time was simply the number of sequential queries times 181 ms. Collapsing query dispatch was worth more than every index combined, and only measuring showed it.",
				],
				points: [
					"/discover: 6 sequential queries → 3, 1,106 → 555 ms median",
					"Dashboard overview: 4 queries → 1, 735 → 185 ms",
					"Database statement time −89% after indexing",
				],
			},
			{
				title: "A load-testing harness that mirrors production",
				body: [
					"Docker Postgres 16, Redis and toxiproxy adding 45 ms of network delay each way, so missing indexes and N+1 queries show up the way they would against the hosted database. A seeded, deterministic 2 GB dataset (30,000 creators, 200,000 recipes, 5 million log credits, 20 million impressions) and four k6 scenarios: browse, search, write and webhook.",
					"Fake Stripe, RevenueCat, Clerk and food-database services inject latency and failures to check that a stalled provider can't pin the connection pool. Scenarios that miss their p95 or error-rate thresholds exit non-zero rather than printing a sad number.",
				],
			},
			{
				title: "A 39-hour job in 7.3 seconds",
				body: [
					"The nightly recipe-scoring job issued one statement per recipe. Rewritten as set-based SQL, it went from 779,034 statements to 9, and from about 39 hours to 7.3 seconds across 194,000 published recipes on the test harness.",
				],
			},
			{
				title: "Offline-first app and charts from scratch",
				body: [
					"The phone's SQLite database is the source of truth for food logs, and the server is reconciled to it, not the other way round.",
					"Weight history is drawn in Skia. The charting library's smoothing implied data between weigh-ins that didn't exist, so the chart draws straight segments between real points.",
				],
			},
			{
				title: "Security rules enforced in code",
				body: [
					"Authentication runs through Clerk with roles read from the signed session token, with no environment-variable fallback. Error responses never include database driver messages, which can embed SQL and bound parameters, and internal IDs never leave the API.",
					"Payments, refunds and webhooks are tested against a real Postgres database rather than mocks.",
				],
			},
		],
		results: {
			caption:
				"k6 at 10 virtual users for a 60-second plateau, 45 ms simulated delay each way, same 2 GB dataset before and after.",
			rows: [
				{ measure: "Browse, median", before: "1,104 ms", after: "369 ms", note: "all optimization passes" },
				{ measure: "Browse, p95", before: "1,194 ms", after: "557 ms", note: "all optimization passes" },
				{ measure: "Search, median", before: "600 ms", after: "382 ms", note: "all optimization passes" },
				{ measure: "Write, median", before: "732 ms", after: "369 ms", note: "all optimization passes" },
				{ measure: "Search response size", before: "8.4 KB", after: "1.4 KB", note: "gzip / Brotli" },
				{ measure: "Review list payload", before: "654 KB", after: "6.7 KB", note: "SQL pagination" },
			],
		},
		lessons: {
			title: "Mistakes, and what changed after them",
			intro:
				"Working alone meant no one else to catch my mistakes. Each of these changed how I work.",
			items: [
				{
					what: "A schema-push command loaded .env implicitly and ran against the production database.",
					change:
						"Verified production was intact, then added a host guard that refuses any benchmark or migration command not pointed at a local database.",
				},
				{
					what: "A test cleanup helper once ran unbounded deletes against the live database.",
					change:
						"Tests now refuse to start unless they target a separate database containing a marker table that application code never creates.",
				},
				{
					what: "Changing the API's listen port took production down while the host still reported it as healthy.",
					change:
						"Diagnosed from a TLS handshake that succeeded while HTTP returned nothing. The host's target port was still pinned to the old value, so I now check what the platform routes to before changing what the app listens on.",
				},
				{
					what: "Three rounds of chart fixes were “verified” against an old Android build.",
					change: "Every visual check now records which build it ran against.",
				},
			],
		},
	},
];

export function getProject(slug: string) {
	return projects.find((p) => p.slug === slug);
}
