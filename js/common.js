// Shared by every page: saved progress, theme, safe text, and the backup buttons.
const KEYS = { plan: "prep_plan_v1", problems: "shitcode_progress_v2", theme: "prep_theme" };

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

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
// The little Markdown the plan uses: `code` and **bold**.
const md = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
const pct = (n, total) => (total ? Math.round((n / total) * 100) : 0);

const LINES = [
  { id: "java", name: "Java", from: 1, to: 6 },
  { id: "solid", name: "SOLID", from: 7, to: 8 },
  { id: "patterns", name: "Design patterns", from: 9, to: 12 },
  { id: "spring", name: "Spring Boot", from: 13, to: 16 },
  { id: "dsa", name: "Data structures and algorithms", from: 17, to: 22 },
  { id: "interview", name: "System design and interviews", from: 23, to: 24 },
];
const lineOf = (week) => LINES.find((l) => week >= l.from && week <= l.to);

$("#theme").addEventListener("click", () => {
  const root = document.documentElement;
  const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = dark ? "light" : "dark";
  try { localStorage.setItem(KEYS.theme, root.dataset.theme); } catch {}
});

$("#backup").addEventListener("click", () => {
  const data = { plan: [...store.get(KEYS.plan)], problems: [...store.get(KEYS.problems)] };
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
  for (const k of ["plan", "problems"]) store.set(KEYS[k], new Set([...store.get(KEYS[k]), ...data[k].filter((x) => typeof x === "string")]));
  location.reload();
});
