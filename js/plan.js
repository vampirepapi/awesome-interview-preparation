const done = store.get(KEYS.plan), solved = store.get(KEYS.problems);
const problems = new Map(PROBLEMS.flatMap((c) => c.items).map((p) => [p[0], p]));
const all = PLAN.flatMap((w) => w.tasks);
const count = (tasks) => tasks.filter((t) => done.has(t.id)).length;
const weeksOf = (l) => PLAN.filter((w) => w.n >= l.from && w.n <= l.to);
const asked = Object.fromEntries(QUESTIONS.map((w) => [w.week, w.items.length]));
const GROUPS = [["Weekdays", (t) => t.day], ["Every day this week", (t) => t.group === "daily"], ["Weekend", (t) => t.group === "weekend"]];

// Which resource topics to show inside each stage.
const topic = (id) => RESOURCES.find((r) => r.id === id).groups.flatMap((g) => g.items);
const HELP = { patterns: topic("design").filter((r) => r.also === "patterns"), interview: [...topic("design"), ...topic("interview")] };
for (const l of LINES) HELP[l.id] ??= topic(l.id);

const problem = (id) => {
  const p = problems.get(id);
  return `<li><label><input type="checkbox" data-prob="${id}"${solved.has(id) ? " checked" : ""}><span class="sr">Solved ${esc(p[1])}</span></label>
    <a href="${leetcode(p)}" target="_blank" rel="noopener">${esc(p[1])}</a><span class="diff ${p[2]}">${p[2]}</span></li>`;
};
const task = (t) => `<li><label class="task"><input type="checkbox" id="${t.id}"${done.has(t.id) ? " checked" : ""}>
  <span>${t.day ? `<b>Day ${t.day}.</b> ` : ""}${md(t.text)}</span></label>${t.problems ? `<ul class="linked" aria-label="Problems to practise">${t.problems.map(problem).join("")}</ul>` : ""}</li>`;

$("#weeks").innerHTML = LINES.map((l) => `
  <h2 class="stage" id="${l.id}" style="--c:var(--${l.id})">${l.name}<span data-stage="${l.id}"></span></h2>
  <div class="rows" style="--c:var(--${l.id})">${weeksOf(l).map((w) => `
    <details class="row" id="week-${w.n}"><summary class="line"><span><b>${esc(w.title)}</b><small>Week ${w.n}</small></span></summary>
      <div class="in">${GROUPS.map(([name, fn]) => {
        const list = w.tasks.filter(fn);
        return list.length ? `<h3>${name}</h3><ul>${list.map(task).join("")}</ul>` : "";
      }).join("")}${asked[w.n] ? `<p class="ask"><a href="questions.html#week-${w.n}">Test yourself: ${asked[w.n]} interview questions on this week</a></p>` : ""}</div></details>`).join("")}
    ${HELP[l.id].length ? `<details class="row"><summary class="line"><span><b>Resources for ${l.name}</b><small>${HELP[l.id].length} ${HELP[l.id].length === 1 ? "link" : "links"}</small></span><span></span><span></span>${CHEVRON}</summary>
      <div class="in"><ul class="links">${HELP[l.id].map(resourceLink).join("")}</ul></div></details>` : ""}
  </div>`).join("");

function show(week) {
  const el = $(`#week-${week}`);
  el.open = true;
  return el;
}

function update() {
  $("#done").textContent = count(all);
  $("#total").textContent = all.length;
  $("#fill").style.width = `${pct(count(all), all.length)}%`;
  for (const w of PLAN) {
    const s = $(`#week-${w.n} > summary`);
    while (s.children.length > 1) s.lastElementChild.remove();
    s.insertAdjacentHTML("beforeend", meter(count(w.tasks), w.tasks.length));
  }
  for (const l of LINES) {
    const ts = weeksOf(l).flatMap((w) => w.tasks);
    $(`[data-stage="${l.id}"]`).textContent = `${count(ts)} / ${ts.length}`;
  }
  const t = nextTask(done);
  $("#continue").hidden = !t;
  if (t) $("#continue").textContent = t.day ? `Continue with day ${t.day}` : "Continue with review tasks";
}

$("#weeks").addEventListener("change", (e) => {
  const id = e.target.dataset.prob;
  const [key, set] = id ? [KEYS.problems, solved] : [KEYS.plan, done]; // Problems share their ticks with ShitCode.
  e.target.checked ? set.add(id || e.target.id) : set.delete(id || e.target.id);
  store.set(key, set);
  update();
});
$("#continue").addEventListener("click", () => {
  const t = nextTask(done);
  show(t.week.n);
  const box = document.getElementById(t.id);
  box.closest("li").scrollIntoView({ block: "center" });
  box.focus({ preventScroll: true });
});

function openHash() {
  const id = location.hash.slice(1), week = id.match(/^week-(\d+)$/), line = LINES.find((l) => l.id === id);
  if (week && PLAN[week[1] - 1]) show(week[1]).scrollIntoView();
  else if (line) {
    const w = weeksOf(line).find((x) => count(x.tasks) < x.tasks.length);
    if (w) show(w.n);
    document.getElementById(id).scrollIntoView();
  }
}
addEventListener("hashchange", openHash);
addEventListener("pageshow", (e) => e.persisted && location.reload()); // Pick up ticks made on ShitCode.
update();
const next = nextTask(done);
if (location.hash) openHash();
else if (next) show(next.week.n);
