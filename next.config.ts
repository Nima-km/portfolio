import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	// Lets the dev server be opened from another device on the local network.
	allowedDevOrigins: ["192.168.1.239"],
};

export default nextConfig;
