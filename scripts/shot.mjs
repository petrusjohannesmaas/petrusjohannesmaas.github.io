// Screenshot helper for agents checking their own work.
//
//   node scripts/shot.mjs /                 -> screenshots/home.png
//   node scripts/shot.mjs /examples/gym     -> screenshots/examples-gym.png
//   node scripts/shot.mjs / --mobile        -> 390px viewport
//   node scripts/shot.mjs / --viewport      -> just the fold, not the full page
//
// Expects the dev server to already be running (`npm run dev`). Override the
// origin with BASE_URL if it is on another port or host.
import { mkdir } from 'node:fs/promises';
import { chromium } from '@playwright/test';

const args = process.argv.slice(2);
const paths = args.filter((a) => !a.startsWith('--'));
const flags = new Set(args.filter((a) => a.startsWith('--')));

const baseUrl = process.env.BASE_URL ?? 'http://localhost:4321';
const outDir = 'screenshots';
const mobile = flags.has('--mobile');
const fullPage = !flags.has('--viewport');

if (paths.length === 0) paths.push('/');

// Turn a path into a flat, readable filename: / -> home, /examples/gym -> examples-gym.
const nameFor = (path) => {
	const slug = path.replace(/^\/|\/$/g, '').replace(/\//g, '-') || 'home';
	return `${slug}${mobile ? '-mobile' : ''}.png`;
};

await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({
	viewport: mobile ? { width: 390, height: 844 } : { width: 1280, height: 900 },
	deviceScaleFactor: 2,
});

for (const path of paths) {
	const url = new URL(path, baseUrl).href;
	const response = await page.goto(url, { waitUntil: 'networkidle' });

	if (!response?.ok()) {
		console.error(`✗ ${url} -> HTTP ${response?.status() ?? 'no response'}`);
		process.exitCode = 1;
		continue;
	}

	const file = `${outDir}/${nameFor(path)}`;
	await page.screenshot({ path: file, fullPage });
	console.log(`✓ ${url} -> ${file}`);
}

await browser.close();
