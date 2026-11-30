import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { profile } from "@/content/profile";
import "./globals.css";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

// Set NEXT_PUBLIC_SITE_URL to the deployed origin so social previews
// resolve to absolute URLs.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
	...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
	title: {
		default: `${profile.name} — ${profile.role}`,
		template: `%s — ${profile.name}`,
	},
	description: profile.description,
	authors: [{ name: profile.name }],
	openGraph: {
		type: "website",
		title: `${profile.name} — ${profile.role}`,
		description: profile.description,
		siteName: profile.name,
	},
	twitter: { card: "summary_large_image" },
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
			<body className="flex min-h-dvh flex-col">
				<a
					href="#main"
					className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-ink focus:px-3 focus:py-2 focus:text-paper"
				>
					Skip to content
				</a>
				<SiteHeader />
				<main id="main" className="flex-1">
					{children}
				</main>
				<SiteFooter />
			</body>
		</html>
	);
}
