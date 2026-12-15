import fs from "node:fs";
import path from "node:path";

// Content validation script for content/ files.
// Warns in local dev; fails (exit 1) when --strict or NODE_ENV=production is set.
const strict =
  process.argv.includes("--strict") || process.env.NODE_ENV === "production";

const contentDir = path.join(process.cwd(), "content");
const files = fs
  .readdirSync(contentDir)
  .filter((name) => name.endsWith(".ts"))
  .map((name) => ({ name, fullPath: path.join(contentDir, name) }));

const warnings = [];
const errors = [];

for (const file of files) {
  const raw = fs.readFileSync(file.fullPath, "utf8");

  if (raw.includes("TODO_AHMAD")) {
    errors.push(`${file.name}: contains TODO_AHMAD placeholder`);
  }

  if (raw.includes("\u2014")) {
    errors.push(`${file.name}: contains em dash character`);
  }

  if (raw.includes("\u2192") || raw.includes("->")) {
    errors.push(`${file.name}: contains arrow symbol`);
  }

  const unconfirmedMatches = raw.match(/confirmed:\s*false/g);
  if (unconfirmedMatches) {
    warnings.push(
      `${file.name}: ${unconfirmedMatches.length} item(s) still marked confirmed: false`
    );
  }
}

// Validate metrics.ts specifically
const metricsPath = path.join(contentDir, "metrics.ts");
const metricsSource = fs.readFileSync(metricsPath, "utf8");
const metricBlocks = metricsSource.match(/\{[^{}]*id:\s*"[^"]+"[^{}]*\}/gs) || [];

for (const block of metricBlocks) {
  const idMatch = block.match(/id:\s*"([^"]+)"/);
  const kindMatch = block.match(/kind:\s*"([^"]+)"/);
  const basisMatch = block.match(/basis:\s*[\r\n\s]*"([^"]*)"/s);
  const id = idMatch ? idMatch[1] : "unknown";
  const kind = kindMatch ? kindMatch[1] : "unknown";
  const basis = basisMatch ? basisMatch[1].trim() : "";

  if (!basis) {
    errors.push(`metrics.ts (${id}): basis is empty`);
  } else if (
    kind === "estimated" &&
    !/assumption/i.test(basis) &&
    !/[x*\/+-]/.test(basis)
  ) {
    errors.push(
      `metrics.ts (${id}): estimated metric must state an assumption or formula in basis`
    );
  }
}

for (const w of warnings) {
  console.warn(`WARN: ${w}`);
}

for (const e of errors) {
  console.error(`ERROR: ${e}`);
}

if (errors.length > 0 || (strict && warnings.length > 0)) {
  console.error(
    strict
      ? "check:content failed in strict/production mode."
      : "check:content found errors."
  );
  process.exit(1);
}

console.log("check:content passed.");
