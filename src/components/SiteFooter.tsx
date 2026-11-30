import { profile } from "@/content/profile";
import { Container, GitHubIcon, LinkedInIcon } from "./ui";

export default function SiteFooter() {
	return (
		<footer className="border-t border-slate-200 bg-slate-50">
			<Container className="flex flex-col gap-4 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
				<p>
					© {new Date().getFullYear()} {profile.name}
				</p>
				<div className="flex items-center gap-5">
					<a href={`mailto:${profile.email}`} className="transition-colors hover:text-slate-900">
						{profile.email}
					</a>
					<a
						href={profile.github}
						target="_blank"
						rel="noopener noreferrer"
						aria-label="GitHub"
						className="transition-colors hover:text-slate-900"
					>
						<GitHubIcon className="size-4" />
					</a>
					<a
						href={profile.linkedin}
						target="_blank"
						rel="noopener noreferrer"
						aria-label="LinkedIn"
						className="transition-colors hover:text-slate-900"
					>
						<LinkedInIcon className="size-4" />
					</a>
				</div>
			</Container>
		</footer>
	);
}
