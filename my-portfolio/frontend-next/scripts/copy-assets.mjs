// Copies images, the CV and stylesheets from the old ../frontend into public/.
// Once copied, commit public/ and this step is skipped where ../frontend is absent.
import { cpSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
for (const dir of ["documents", "styles"]) {
  const from = join(root, "..", "frontend", dir);
  const to = join(root, "public", dir);
  // force:false keeps any file you have since edited in public/
  if (existsSync(from)) cpSync(from, to, { recursive: true, force: false });
  else if (!existsSync(to)) console.warn(`Missing ${dir}: copy frontend/${dir} into public/${dir}`);
}
