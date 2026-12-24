const tasks = PLAN.flatMap((w) => w.tasks.map((t) => ({ ...t, week: w })));

function renderNext(done) {
  // Study days lead; weekend tasks only come up once every day is ticked.
  const next = tasks.find((t) => t.day && !done.has(t.id)) || tasks.find((t) => !done.has(t.id));
  const started = tasks.some((t) => done.has(t.id));
  if (!next) {
    $("#next").innerHTML = `<p class="where">Final stop</p><h2>You finished all 24 weeks</h2><p>Go get the offer. May the Force be with you.</p>`;
    return null;
  }
  $("#next").innerHTML = `
    <p class="where">${started ? "Next stop" : "First stop"}: week ${next.week.n}, ${esc(next.week.title)}</p>
    <h2>${next.day ? `Day ${next.day} of 120` : "Remaining review task"}</h2>
    <p>${md(next.text)}</p>
    <div class="acts">
      <button class="btn main" id="mark" type="button">Mark as done</button>
      <a class="btn" href="plan.html#week-${next.week.n}">Open week ${next.week.n}</a>
    </div>`;
  $("#mark").addEventListener("click", () => {
    const now = store.get(KEYS.plan).add(next.id);
    store.set(KEYS.plan, now);
    render();
    $("#mark")?.focus();
  });
  return next.week.n;
}

function render() {
  const done = store.get(KEYS.plan);
  const here = renderNext(done);
  $("#map").innerHTML = PLAN.map((w) => {
    const row = Math.ceil(w.n / 8), i = (w.n - 1) % 8;
    const n = w.tasks.filter((t) => done.has(t.id)).length;
    const cls = ["stop", w.n === here && "here", w.n === 8 && "turn", w.n === 16 && "turn left"].filter(Boolean).join(" ");
    return `<li class="${cls}" style="--c:var(--${lineOf(w.n).id});--p:${pct(n, w.tasks.length)}%;grid-area:${row}/${row === 2 ? 8 - i : i + 1}">
      <a href="plan.html#week-${w.n}"><span class="dot"></span><b>Week ${w.n}</b> <span class="t">${esc(w.title)}</span>
      <span class="sr">${n} of ${w.tasks.length} tasks done${w.n === here ? ", you are here" : ""}</span></a></li>`;
  }).join("");
  const total = tasks.filter((t) => done.has(t.id)).length;
  $("#total").textContent = `${total} of ${tasks.length} tasks done`;

  const solved = store.get(KEYS.problems);
  const all = PROBLEMS.flatMap((c) => c.items);
  $("#lists").innerHTML = [["Blind 75", all.filter((p) => p[4])], ["NeetCode 150", all]].map(([name, list]) => {
    const n = list.filter((p) => solved.has(p[0])).length;
    return `<p><b>${name}</b>: ${n} of ${list.length} solved</p><div class="bar"><i style="width:${pct(n, list.length)}%"></i></div>`;
  }).join("");
}

function renderResources() {
  const q = $("#q").value.trim().toLowerCase(), free = $("#free").checked;
  const html = RESOURCES.map((t) => {
    const groups = t.groups.map((g) => {
      const items = g.items.filter((r) => !(free && r.paid) &&
        [r.title, r.note, r.kind, r.paid ? "paid" : "free", g.name, t.name].join(" ").toLowerCase().includes(q));
      return items.length ? `<div class="group"><h3>${esc(g.name)}</h3><ul>${items.map((r) => `
        <li><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.title)}</a>
        <small>${esc([r.kind[0].toUpperCase() + r.kind.slice(1), r.paid && "paid"].filter(Boolean).join(", "))}${r.note ? `. ${esc(r.note)}` : ""}</small></li>`).join("")}</ul></div>` : "";
    }).join("");
    const [a, b] = t.weeks;
    return groups && `<section class="topic" style="--c:var(--${t.id})"><div><h2>${esc(t.name)}</h2>
      <p class="dim">For ${a === b ? `week ${a}` : `weeks ${a} to ${b}`}</p></div><div class="groups">${groups}</div></section>`;
  }).join("");
  $("#resources").innerHTML = html || `<p class="empty">No resources match. Try a shorter search${free ? ", or include paid ones" : ""}.</p>`;
}

$("#key").innerHTML = LINES.map((l) => `<li style="--c:var(--${l.id})">${l.name}</li>`).join("");
$("#q").addEventListener("input", renderResources);
$("#free").addEventListener("change", renderResources);
addEventListener("pageshow", (e) => e.persisted && render());
render();
renderResources();
