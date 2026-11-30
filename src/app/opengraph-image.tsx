import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";

export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
	return new ImageResponse(
		(
			<div
				style={{
					width: "100%",
					height: "100%",
					display: "flex",
					flexDirection: "column",
					justifyContent: "center",
					padding: 80,
					background: "#ffffff",
					color: "#0f172a",
					borderTop: "16px solid #2563eb",
				}}
			>
				<div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -2 }}>{profile.name}</div>
				<div style={{ fontSize: 40, marginTop: 12, color: "#2563eb" }}>{profile.role}</div>
				<div style={{ display: "flex", flexDirection: "column", marginTop: 56, gap: 14 }}>
					{projects.map((p) => (
						<div key={p.slug} style={{ display: "flex", fontSize: 30, color: "#475569" }}>
							<span style={{ fontWeight: 700, color: "#0f172a", marginRight: 16 }}>{p.name}</span>
							{p.tagline}
						</div>
					))}
				</div>
			</div>
		),
		size,
	);
}
