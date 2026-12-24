// Regenerates the derived files. No dependencies: `node scripts/build.mjs`
//   resources/interview_plan.md -> data/plan.js
//   data/resources.js           -> the resource list inside README.md
//   data/questions.js           -> resources/interview_questions.md
// `--check` changes nothing and fails if any of them is out of date.
import { readFileSync, writeFileSync } from "node:fs";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const read = (p) => readFileSync(new URL(p, root), "utf8");
const load = (p) => {
  const ctx = { window: {} };
  vm.runInNewContext(read(p), ctx);
  return ctx.window;
};

function parsePlan(md) {
  const weeks = [];
  let week, group;
  for (const line of md.split(/\r?\n/)) {
    let m;
    if ((m = line.match(/^##### Week (\d+): (.+)/))) {
      week = { n: +m[1], title: m[2].trim(), tasks: [] };
      weeks.push(week);
      group = "day";
    } else if (week && (m = line.match(/^\*\s+\*\*(.+?):\*\*\s*$/))) {
      group = /daily/i.test(m[1]) ? "daily" : "weekend";
    } else if (week && (m = line.match(/^\s*\*\s+\[ \]\s+(.+)/))) {
      // "text <!-- permanent-id: problem-id problem-id -->"
      const c = m[1].match(/^(.*?)\s*<!--\s*([\w-]+)(?::\s*([\w -]+?))?\s*-->\s*$/);
      if (!c) throw new Error(`Week ${week.n}: task needs an id comment at the end: ${m[1]}`);
      const day = c[1].match(/^\*\*Day (\d+):\*\*\s*(.+)/);
      const task = day ? { id: c[2], day: +day[1], text: day[2] } : { id: c[2], group, text: c[1] };
      if (c[3]) task.problems = c[3].split(/\s+/);
      week.tasks.push(task);
    } else if (/^(#{1,4} |---)/.test(line)) week = undefined;
  }
  return weeks;
}

const weeks = parsePlan(read("resources/interview_plan.md"));
const days = weeks.flatMap((w) => w.tasks).filter((t) => t.day).map((t) => t.day);
if (weeks.length !== 24 || days.length !== 120 || days.some((d, i) => d !== i + 1))
  throw new Error(`Plan should have 24 weeks and days 1-120 in order; found ${weeks.length} weeks, ${days.length} days`);

const tasks = weeks.flatMap((w) => w.tasks);
const seen = new Set();
for (const t of tasks) {
  if (seen.has(t.id)) throw new Error(`Task id used twice: ${t.id}`);
  seen.add(t.id);
}
const known = new Set(load("data/problems.js").PROBLEMS.flatMap((c) => c.items.map((p) => p[0])));
const unknown = tasks.flatMap((t) => t.problems || []).filter((p) => !known.has(p));
if (unknown.length) throw new Error(`Not in data/problems.js: ${unknown.join(", ")}`);

const bank = load("data/questions.js").QUESTIONS;
const qids = new Set();
for (const w of bank) for (const x of w.items) {
  if (!weeks[w.week - 1]) throw new Error(`Questions for a week that doesn't exist: ${w.week}`);
  if (!x.id || !x.q || !x.a) throw new Error(`Question needs id, q and a: ${JSON.stringify(x).slice(0, 80)}`);
  if (qids.has(x.id)) throw new Error(`Question id used twice: ${x.id}`);
  qids.add(x.id);
}
const block = (lines) => (lines ? `\n\n\`\`\`${/^SELECT/.test(lines[0]) ? "sql" : "java"}\n${lines.join("\n")}\n\`\`\`` : "");
const questionsMd = "<!-- Generated from data/questions.js by scripts/build.mjs. Do not edit. -->\n\n# Interview questions\n\n" +
  bank.map((w) => `## Week ${w.week}: ${weeks[w.week - 1].title}\n\n` +
    w.items.map((x) => `### ${x.q}${block(x.code)}\n\n${x.a}${block(x.fix)}`).join("\n\n")).join("\n\n") + "\n";

const planJs =
  "// Generated from resources/interview_plan.md by scripts/build.mjs. Do not edit.\n" +
  `window.PLAN = ${JSON.stringify(weeks, null, 1)};\n`;

const list = load("data/resources.js").RESOURCES.map((t) =>
  `### ${t.name}\n\n` +
  t.groups.map((g) => `**${g.name}**\n\n` + g.items.map((r) =>
    `- [${r.title}](${r.url})${r.paid ? " (paid)" : ""}${r.note ? `: ${r.note}` : ""}`).join("\n")).join("\n\n")
).join("\n\n");
const readme = read("README.md").replace(
  /(<!-- resources:start.*?-->)[\s\S]*?(<!-- resources:end -->)/,
  (_, a, b) => `${a}\n\n${list}\n\n${b}`);

let stale = false;
for (const [path, text] of [["data/plan.js", planJs], ["README.md", readme], ["resources/interview_questions.md", questionsMd]]) {
  let old = "";
  try { old = read(path); } catch {}
  if (old === text) continue;
  stale = true;
  if (process.argv.includes("--check")) console.error(`${path} is out of date. Run: node scripts/build.mjs`);
  else { writeFileSync(new URL(path, root), text); console.log(`updated ${path}`); }
}
if (stale && process.argv.includes("--check")) process.exit(1);
