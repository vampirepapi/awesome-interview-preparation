// Shared by every page: saved progress, theme, safe text, and the backup buttons.
const KEYS = { plan: "prep_plan_v1", problems: "shitcode_progress_v2", revise: "shitcode_revise_v1", questions: "prep_questions_v1", theme: "prep_theme" };

const store = {
  get(key) {
    try {
      const v = JSON.parse(localStorage.getItem(key));
      return new Set(Array.isArray(v) ? v : []);
    } catch { return new Set(); }
  },
  set(key, set) {
    try { localStorage.setItem(key, JSON.stringify([...set])); }
    catch { alert("Your browser is blocking storage, so progress can't be saved on this device."); }
  },
};

// Question reviews: { id: [streak, dayDue] }. Each time you know one, the wait before it returns gets longer.
const today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
const WAITS = [0, 2, 7, 21, 60];
const recall = {
  clean: (v) => Object.fromEntries(Object.entries(v && typeof v === "object" && !Array.isArray(v) ? v : {}).filter(([, e]) =>
    Array.isArray(e) && Number.isInteger(e[0]) && e[0] >= 0 && e[0] < WAITS.length && Number.isInteger(e[1]))),
  get() {
    try { return recall.clean(JSON.parse(localStorage.getItem(KEYS.questions))); } catch { return {}; }
  },
  due: (data, id) => !!data[id] && data[id][1] <= today(),
  mark(data, id, knew) {
    const streak = knew ? Math.min((data[id]?.[0] || 0) + 1, WAITS.length - 1) : 0;
    data[id] = [streak, today() + WAITS[streak]];
    recall.save(data);
  },
  save(data) {
    try { localStorage.setItem(KEYS.questions, JSON.stringify(data)); }
    catch { alert("Your browser is blocking storage, so progress can't be saved on this device."); }
  },
};

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
// The little Markdown the plan uses: `code` and **bold**.
const md = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
const pct = (n, total) => (total ? Math.round((n / total) * 100) : 0);

const LINES = [
  { id: "java", name: "Java and the JVM", from: 1, to: 7 },
  { id: "patterns", name: "SOLID and design patterns", from: 8, to: 10 },
  { id: "databases", name: "SQL and databases", from: 11, to: 11 },
  { id: "spring", name: "Spring Boot", from: 12, to: 15 },
  { id: "microservices", name: "Microservices, Kafka and Docker", from: 16, to: 16 },
  { id: "dsa", name: "Data structures and algorithms", from: 17, to: 22 },
  { id: "interview", name: "System design and interviews", from: 23, to: 24 },
];
const span = (a, b) => (a === b ? `Week ${a}` : `Weeks ${a} to ${b}`);


const CHEVRON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';
// The right-hand side of every topic row: progress bar, count, arrow.
const meter = (n, total) => `<span class="bar"><i style="width:${pct(n, total)}%"></i></span><span class="n">${n} / ${total}</span>${CHEVRON}`;

// First unticked study day; leftover weekend tasks only come up after day 120.
function nextTask(done) {
  const all = PLAN.flatMap((w) => w.tasks.map((t) => ({ ...t, week: w })));
  return all.find((t) => t.day && !done.has(t.id)) || all.find((t) => !done.has(t.id));
}
// First unsolved problem, finishing the Blind 75 before the rest.
function nextProblem(solved, items = PROBLEMS.flatMap((c) => c.items)) {
  return items.find((p) => p[4] && !solved.has(p[0])) || items.find((p) => !solved.has(p[0]));
}
const leetcode = (p) => `https://leetcode.com/problems/${p[3]}/`;

const resourceLink = (r) => `<li><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.title)}</a>
  <small>${r.kind[0].toUpperCase() + r.kind.slice(1)}${r.paid ? ", paid" : ""}${r.note ? `. ${esc(r.note)}` : ""}</small></li>`;

$("#theme").addEventListener("click", () => {
  const root = document.documentElement;
  const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = dark ? "light" : "dark";
  try { localStorage.setItem(KEYS.theme, root.dataset.theme); } catch {}
});

$("#backup").addEventListener("click", () => {
  const data = Object.fromEntries(["plan", "problems", "revise"].map((k) => [k, [...store.get(KEYS[k])]]));
  data.questions = recall.get();
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: "application/json" }));
  a.download = "interview-prep-progress.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});

$("#restore").addEventListener("click", () => $("#restore-file").click());
$("#restore-file").addEventListener("change", async (e) => {
  const file = e.target.files[0];
  e.target.value = "";
  if (!file) return;
  let data;
  try { data = JSON.parse(await file.text()); } catch {}
  if (!Array.isArray(data?.plan) || !Array.isArray(data?.problems)) return alert("That isn't a progress backup from this site.");
  // Merge, so restoring an old backup never loses newer progress.
  for (const k of ["plan", "problems", "revise"]) store.set(KEYS[k], new Set([...store.get(KEYS[k]), ...(Array.isArray(data[k]) ? data[k] : []).filter((x) => typeof x === "string")]));
  recall.save({ ...recall.clean(data.questions), ...recall.get() });
  location.reload();
});
