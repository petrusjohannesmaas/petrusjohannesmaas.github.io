// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	server: {
		// Bind to all interfaces so the dev server is reachable over Tailscale
		// (localhost keeps working too).
		host: true,
		port: 4321,
		// Vite blocks requests whose Host header it doesn't recognise. The leading
		// dot allows any host under the tailnet, e.g. debian.tail9f6fa3.ts.net.
		allowedHosts: ['.tail9f6fa3.ts.net'],
	},
});
