import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "../..");
const skillsDir = join(root, "skills");
const readme = readFileSync(join(root, "README.md"), "utf8");

const onDisk = readdirSync(skillsDir)
  .filter((name) => existsSync(join(skillsDir, name, "SKILL.md")))
  .sort();

const linked = [
  ...new Set(
    [...readme.matchAll(/\(skills\/([^/)]+)\/SKILL\.md\)/g)].map(
      (match) => match[1],
    ),
  ),
].sort();

const missingInReadme = onDisk.filter((name) => !linked.includes(name));
const missingOnDisk = linked.filter((name) => !onDisk.includes(name));

if (missingInReadme.length > 0 || missingOnDisk.length > 0) {
  if (missingInReadme.length > 0) {
    console.error(`README.md missing skills: ${missingInReadme.join(", ")}`);
  }
  if (missingOnDisk.length > 0) {
    console.error(`README.md links missing skills: ${missingOnDisk.join(", ")}`);
  }
  process.exit(1);
}
