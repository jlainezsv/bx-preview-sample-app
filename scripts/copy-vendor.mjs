import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

function copy(from, to) {
	const target = resolve(root, to);
	mkdirSync(dirname(target), { recursive: true });
	copyFileSync(resolve(root, from), target);
	console.log(`copied ${from} -> ${to}`);
}

copy(
	"node_modules/alpinejs/dist/cdn.min.js",
	"public/includes/js/alpine.min.js"
);
copy(
	"node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2",
	"public/includes/fonts/plus-jakarta-sans-latin-wght-normal.woff2"
);
copy(
	"node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-ext-wght-normal.woff2",
	"public/includes/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2"
);
