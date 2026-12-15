// Scans every text file in the site for strings that look like real personal or company data.
// Usage (from the site root):  node demos/check_sensitive.js
// Exit code 1 if anything suspicious is found.
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const SKIP_DIRS = new Set([".git", ".claude", "node_modules"]);
const TEXT_EXT = new Set([".html", ".css", ".js", ".md", ".csv", ".txt", ".json", ".svg"]);
const SKIP_FILES = new Set(["PORTFOLIO_BRIEF.md", "check_sensitive.js"]);
const ALLOWED_EMAILS = new Set(["pmchi1408@gmail.com"]);

const CHECKS = [
  // Vietnamese phone numbers: 0xxxxxxxxx or +84xxxxxxxxx (spaces/dots allowed)
  ["phone", /(?<![\w.])(?:\+84|0)(?:[\s.-]?\d){9}(?![\d.])/g],
  ["email", /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g],
  // CCCD (12 digits) or old CMND (9 digits) as a standalone number
  ["national-id", /(?<![\d.,:])(?:\d{12}|\d{9})(?!\d)/g],
  // Full money amounts: 1.000.000 / 1,000,000 or with đ / VND / VNĐ
  ["money", /\d{1,3}(?:[.,]\d{3}){2,}|\d[\d.,]*\s?(?:đ|₫|VNĐ|VND)(?![A-Za-z])/g],
  // Bank account-like long digit runs
  ["long-number", /(?<![\d#.])\d{10,}(?![\d.])/g],
];

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) { if (!SKIP_DIRS.has(e.name)) walk(path.join(dir, e.name), out); }
    else if (TEXT_EXT.has(path.extname(e.name).toLowerCase()) && !SKIP_FILES.has(e.name)) out.push(path.join(dir, e.name));
  }
  return out;
}

let hits = 0;
for (const file of walk(ROOT)) {
  const lines = fs.readFileSync(file, "utf8").split(/\r?\n/);
  lines.forEach((line, i) => {
    // Ignore SVG path/geometry data, which is full of numbers
    const text = line.replace(/\s(?:d|viewBox|points|transform)="[^"]*"/g, "");
    for (const [name, re] of CHECKS) {
      for (const m of text.matchAll(re)) {
        if (name === "email" && ALLOWED_EMAILS.has(m[0].toLowerCase())) continue;
        hits++;
        console.log(`${path.relative(ROOT, file)}:${i + 1}  [${name}]  ${m[0]}`);
      }
    }
  });
}
console.log(hits ? `\n${hits} suspicious string(s) found.` : "No phone numbers, foreign emails, ID numbers or full money amounts found.");
process.exit(hits ? 1 : 0);
