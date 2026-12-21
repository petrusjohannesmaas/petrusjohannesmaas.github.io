import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // The repo is petrusjohannesmaas.github.io, so Pages serves the site at the
  // domain root and no `base` is needed.
  site: 'https://petrusjohannesmaas.github.io',
  server: {
    // The port ~/Code/ports.toml on runner gives this project (dev-port get
    // portfolio). `dev-https 8113 -- astro dev` serves it on the tailnet. The
    // host stays unset, so Astro listens on localhost only and the tailnet
    // reaches it through `tailscale serve`.
    port: 8113,
    // Vite rejects hosts it does not recognise. This must live on Astro's
    // `server`, not `vite.server`, which Astro overwrites.
    allowedHosts: ['runner.tail9f6fa3.ts.net'],
  },
  // Astro 7 defaults to 'jsx', which drops some spaces between inline elements.
  compressHTML: true,
  devToolbar: {
    // The toolbar overlays the bottom of the page over the tailnet.
    enabled: false,
  },
  vite: {
    // Stop when 8113 is taken instead of moving to a port dev-https does not
    // serve. Astro's own `server` has no strictPort and drops one put there.
    server: { strictPort: true },
  },
});
