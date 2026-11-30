import Image from "next/image";
import type { Project, Shot } from "@/content/projects";

/** A UI screenshot with a light border. */
export function Screenshot({
	shot,
	sizes,
	priority = false,
	className = "",
}: {
	shot: Shot;
	sizes: string;
	priority?: boolean;
	className?: string;
}) {
	return (
		<Image
			src={shot.src}
			alt={shot.alt}
			width={shot.width}
			height={shot.height}
			sizes={sizes}
			preload={priority}
			className={`h-auto w-full rounded-lg border border-slate-200 bg-white shadow-sm ${className}`}
		/>
	);
}

/** A phone screen in a plain dark bezel. Pass `animated` to show the moving version. */
export function PhoneScreen({
	shot,
	animated,
	priority = false,
	className = "",
}: {
	shot: Shot;
	animated?: string;
	priority?: boolean;
	className?: string;
}) {
	return (
		<div className={`rounded-[1.75rem] bg-slate-900 p-1.5 shadow-md ${className}`}>
			<Image
				src={animated ?? shot.src}
				alt={shot.alt}
				width={shot.width}
				height={shot.height}
				sizes="260px"
				preload={priority}
				unoptimized={Boolean(animated)}
				className="h-auto w-full rounded-[1.4rem]"
			/>
		</div>
	);
}

/** A project's cover image on a neutral panel. */
export function ProjectImage({
	project,
	priority = false,
	className = "",
}: {
	project: Project;
	priority?: boolean;
	className?: string;
}) {
	const { cover } = project;
	return (
		<div className={`flex items-center justify-center rounded-lg bg-slate-100 p-6 ${className}`}>
			{cover.kind === "phone" ? (
				<PhoneScreen shot={cover} priority={priority} className="w-44 sm:w-48" />
			) : (
				<Screenshot shot={cover} sizes="(min-width: 768px) 420px, 90vw" priority={priority} />
			)}
		</div>
	);
}
