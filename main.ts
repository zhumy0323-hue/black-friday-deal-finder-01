// DealHound's hand-in: a Node 22 program, standard library only. The site itself
// is the plain static files under app/ — index.html, style.css and four small
// modules, no build step, nothing loaded over the network — and the screenshots in
// screenshots/ are real renders of that site in a browser. This program copies
// both into the grader's output directory and writes dossier.json, the summary
// the judge reads, with the kit's vendored make.fun library. It is deterministic:
// the same repository always writes the same bytes, so the grader's two runs
// agree. Leave vendor/makefun-frontend.ts exactly as the kit ships it: the scorer rebuilds
// the dossier with its own copy and the two must match byte for byte.
//
// Run it outside the grader with MAKEFUN_OUTPUT_DIR standing in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
