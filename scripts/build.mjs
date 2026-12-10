import { fileURLToPath } from "node:url";
import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { pages } from "../src/pages.mjs";
import { layout } from "../src/ui.mjs";

const output = fileURLToPath(new URL("../dist/", import.meta.url));
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(new URL("../public/", import.meta.url), output, { recursive: true });
await Promise.all(Object.entries(pages).map(async ([path, page]) => {
  if (path !== "/404") await mkdir(join(output, path), { recursive: true });
  const file = path === "/404" ? join(output, "404.html") : join(output, path, "index.html");
  await writeFile(file, layout(path, page, page.render()));
}));
console.log(`Built ${Object.keys(pages).length - 1} public-facing pages and a 404 page.`);

