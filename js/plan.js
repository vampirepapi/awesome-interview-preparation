const done = store.get(KEYS.plan);
const all = PLAN.flatMap((w) => w.tasks);
const GROUPS = { daily: "Every day this week", weekend: "Weekend" };
const finished = (w) => w.tasks.filter((t) => done.has(t.id)).length;

const task = (t) => `<li><label class="task"><input type="checkbox" id="${t.id}"${done.has(t.id) ? " checked" : ""}>
  <span>${t.day ? `<b>Day ${t.day}.</b> ` : ""}${md(t.text)}</span></label></li>`;

const current = (PLAN.find((w) => w.tasks.some((t) => t.day && !done.has(t.id))) || PLAN.find((w) => finished(w) < w.tasks.length))?.n;
$("#weeks").innerHTML = PLAN.map((w) => `
  <details class="block" id="week-${w.n}" style="--c:var(--${lineOf(w.n).id})"${w.n === current ? " open" : ""}>
    <summary><h2>Week ${w.n}: ${esc(w.title)}</h2><span class="count"></span></summary>
    <div class="tasks">
      <div><h3>Weekdays</h3><ul>${w.tasks.filter((t) => t.day).map(task).join("")}</ul></div>
      <div>${Object.keys(GROUPS).map((g) => {
        const list = w.tasks.filter((t) => t.group === g);
        return list.length ? `<h3>${GROUPS[g]}</h3><ul>${list.map(task).join("")}</ul>` : "";
      }).join("")}</div>
    </div>
  </details>`).join("");

function update() {
  const n = all.filter((t) => done.has(t.id)).length;
  $("#done").textContent = `${n} of ${all.length}`;
  $("#fill").style.width = `${pct(n, all.length)}%`;
  for (const w of PLAN) $(`#week-${w.n} .count`).textContent = `${finished(w)} of ${w.tasks.length} done`;
}

$("#weeks").addEventListener("change", (e) => {
  e.target.checked ? done.add(e.target.id) : done.delete(e.target.id);
  store.set(KEYS.plan, done);
  update();
});

const weeks = [...document.querySelectorAll("details.block")];
const toggle = $("#toggle");
toggle.addEventListener("click", () => {
  const open = weeks.some((d) => !d.open);
  weeks.forEach((d) => (d.open = open));
  toggle.textContent = open ? "Close all weeks" : "Open all weeks";
});

function openHash() {
  const el = /^#week-\d+$/.test(location.hash) && $(location.hash);
  if (el) { el.open = true; el.scrollIntoView(); }
}
addEventListener("hashchange", openHash);
update();
openHash();
