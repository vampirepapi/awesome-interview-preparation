function render() {
  const done = store.get(KEYS.plan), solved = store.get(KEYS.problems);
  const tasks = PLAN.flatMap((w) => w.tasks);
  const all = PROBLEMS.flatMap((c) => c.items);
  const t = nextTask(done);
  // Today's own problems come first, then the Blind 75 in order.
  const todays = (t?.problems || []).map((id) => all.find((x) => x[0] === id));
  const today = todays.find((x) => !solved.has(x[0])), p = today || nextProblem(solved);
  const nDone = tasks.filter((x) => done.has(x.id)).length, nSolved = all.filter((x) => solved.has(x[0])).length;

  $("#study").innerHTML = t ? `<p class="dim">${t.day ? "Study" : "Review"}, week ${t.week.n}: ${esc(t.week.title)}</p>
    <h2>${t.day ? `Day ${t.day}` : "Remaining review task"}</h2><p>${md(t.text)}</p>
    ${todays.length ? `<p class="dim">${todays.filter((x) => solved.has(x[0])).length} of ${todays.length} practice problems solved</p>` : ""}
    <div class="acts"><button class="btn main" id="mark-task" type="button">Mark as done</button>
    <a class="btn" href="plan.html#week-${t.week.n}">Open week ${t.week.n}</a></div>`
    : `<h2>You finished all 24 weeks</h2><p>Go get the offer. May the Force be with you.</p>`;
  $("#solve").innerHTML = p ? `<p class="dim">Practise, ${today && t.day ? `for day ${t.day}` : today ? "for this review" : p[4] ? "Blind 75" : "NeetCode 150"}</p>
    <h2>${esc(p[1])}</h2><p class="diff ${p[2]}">${p[2]}</p>
    <div class="acts"><a class="btn main" href="${leetcode(p)}" target="_blank" rel="noopener">Solve on LeetCode</a>
    <button class="btn" id="mark-prob" type="button">Mark as solved</button></div>`
    : `<h2>All 150 problems solved</h2><p>Revisit the ones you starred for revision.</p>`;

  $("#mark-task")?.addEventListener("click", () => { store.set(KEYS.plan, store.get(KEYS.plan).add(t.id)); render(); $("#mark-task")?.focus(); });
  $("#mark-prob")?.addEventListener("click", () => { store.set(KEYS.problems, store.get(KEYS.problems).add(p[0])); render(); $("#mark-prob")?.focus(); });

  const qs = QUESTIONS.flatMap((w) => w.items), reviews = recall.get();
  const due = qs.filter((x) => recall.due(reviews, x.id)).length;

  $("#totals").textContent = `${nDone} of ${tasks.length} tasks done`;
  $("#topics").innerHTML = LINES.map((l) => {
    const ts = PLAN.filter((w) => w.n >= l.from && w.n <= l.to).flatMap((w) => w.tasks);
    return `<li class="row"><a class="line" href="plan.html#${l.id}">
      <span><b>${l.name}</b><small>${span(l.from, l.to)}</small></span>${meter(ts.filter((x) => done.has(x.id)).length, ts.length)}</a></li>`;
  }).join("") + `<li class="row"><a class="line" href="questions.html"><span><b>Interview questions</b><small>${due ? `${due} to review today` : "Test yourself on what you've studied"}</small></span>${meter(qs.filter((x) => reviews[x.id]?.[0]).length, qs.length)}</a></li>`
  + `<li class="row"><a class="line" href="shitcode.html"><span><b>LeetCode problems</b><small>Blind 75 and NeetCode 150</small></span>${meter(nSolved, all.length)}</a></li>`;
}
addEventListener("pageshow", (e) => e.persisted && render());
render();
