import Link from "next/link";
import { profile } from "@/content/profile";

const nav = [
	{ href: "/#projects", label: "Projects" },
	{ href: "/#experience", label: "Experience", hideOnMobile: true },
	{ href: "/#about", label: "About", hideOnMobile: true },
	{ href: "/#contact", label: "Contact", hideOnMobile: true },
];

export default function SiteHeader() {
	return (
		<header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
			<div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-5 sm:px-8">
				<Link href="/" className="text-lg font-bold text-slate-900">
					{profile.name}
				</Link>
				<nav aria-label="Main" className="flex items-center gap-5 text-sm font-medium text-slate-600 sm:gap-7">
					{nav.map((item) => (
						<Link
							key={item.href}
							href={item.href}
							className={`transition-colors hover:text-blue-600 ${item.hideOnMobile ? "hidden sm:inline" : ""}`}
						>
							{item.label}
						</Link>
					))}
					<a
						href={profile.resume}
						target="_blank"
						rel="noopener noreferrer"
						className="text-blue-600 transition-colors hover:text-blue-700"
					>
						Resume
					</a>
				</nav>
			</div>
		</header>
	);
}
