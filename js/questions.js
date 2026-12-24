const all = QUESTIONS.flatMap((w) => w.items.map((x) => ({ ...x, week: w.week })));
const saved = recall.get();
let queue = [], open = false;

// The filter is "", a stage id such as "java", or "week-7".
const inScope = (x) => {
  const v = $("#topic").value, line = LINES.find((l) => l.id === v);
  return !v || (line ? x.week >= line.from && x.week <= line.to : v === `week-${x.week}`);
};
const status = (x) => (!saved[x.id] ? "New" : saved[x.id][0] ? "Known" : "Revise");
const code = (lines) => (lines ? `<pre tabindex="0"><code>${esc(lines.join("\n"))}</code></pre>` : "");
const answer = (x) => `<p>${md(x.a)}</p>${code(x.fix)}`;

// Due reviews first, then unseen questions in plan order.
function buildQueue() {
  const items = all.filter(inScope);
  queue = [...items.filter((x) => recall.due(saved, x.id)), ...items.filter((x) => !saved[x.id])];
  open = false;
}

function renderCard() {
  const x = queue[0], items = all.filter(inScope);
  const due = queue.filter((i) => saved[i.id]).length;
  if (!x) {
    const days = Math.min(...items.map((i) => saved[i.id][1])) - today();
    $("#card").innerHTML = `<h2>You're done for today</h2>
      <p>You've been through every question here. The next review is ${days === 1 ? "tomorrow" : `in ${days} days`}.</p>
      ${$("#topic").value ? '<div class="acts"><button class="btn main" id="everything" type="button">Practise all topics</button></div>' : ""}`;
    $("#everything")?.addEventListener("click", () => { $("#topic").value = ""; change(); });
    return;
  }
  $("#card").innerHTML = `<p class="dim">Week ${x.week}: ${esc(PLAN[x.week - 1].title)}</p>
    <h2>${md(x.q)}</h2>${code(x.code)}
    ${open ? `<div class="answer" id="answer" tabindex="-1">${answer(x)}</div>
      <div class="acts"><button class="btn" id="revise" type="button">Revise again</button><button class="btn main" id="knew" type="button">I knew it</button></div>`
    : `<div class="acts"><button class="btn main" id="reveal" type="button">Show answer</button></div>`}
    <p class="dim left">${due} to review, ${queue.length - due} new</p>`;
  $("#reveal")?.addEventListener("click", () => { open = true; renderCard(); $("#answer").focus({ preventScroll: true }); });
  $("#knew")?.addEventListener("click", () => mark(x, true));
  $("#revise")?.addEventListener("click", () => mark(x, false));
}

function mark(x, knew) {
  recall.mark(saved, x.id, knew);
  queue.shift();
  if (!knew) queue.splice(5, 0, x); // Ask it again a few questions later.
  open = false;
  renderCard();
  score();
  ($("#reveal") || $("#card")).focus({ preventScroll: true });
  const top = $("#card").getBoundingClientRect().top;
  if (top < 0) $("#card").scrollIntoView();
}

function score() {
  const known = all.filter((x) => status(x) === "Known").length;
  $("#done").textContent = known;
  $("#total").textContent = all.length;
  $("#fill").style.width = `${pct(known, all.length)}%`;
  $("#levels").innerHTML = ["New", "Revise", "Known"].map((s) =>
    `<div><dt class="${s}">${s}</dt><dd>${all.filter((x) => status(x) === s).length}</dd></div>`).join("");
  for (const el of document.querySelectorAll("[data-line]")) {
    const items = all.filter((x) => x.week >= el.dataset.from && x.week <= el.dataset.to);
    const s = el.querySelector("summary");
    while (s.children.length > 1) s.lastElementChild.remove();
    s.insertAdjacentHTML("beforeend", meter(items.filter((x) => status(x) === "Known").length, items.length));
  }
  for (const el of document.querySelectorAll("[data-status]")) {
    const s = status(all.find((x) => x.id === el.dataset.status));
    el.textContent = s;
    el.className = s;
  }
}

function renderList() {
  const q = $("#q").value.trim().toLowerCase();
  $("#list").innerHTML = LINES.map((l) => {
    const items = all.filter((x) => x.week >= l.from && x.week <= l.to &&
      [x.q, x.a, ...(x.code || []), ...(x.fix || [])].join(" ").toLowerCase().includes(q));
    return items.length ? `<details class="row" data-line="${l.id}" data-from="${l.from}" data-to="${l.to}"${q ? " open" : ""}>
      <summary class="line"><span><b>${l.name}</b><small>${span(l.from, l.to)}</small></span></summary>
      <div class="in">${items.map((x) => `<details class="qa"><summary><span>${md(x.q)}</span><small data-status="${x.id}"></small></summary>
        ${code(x.code)}${answer(x)}</details>`).join("")}</div></details>` : "";
  }).join("") || `<p class="empty">No questions match. Try a shorter search.</p>`;
  score();
}

function change() {
  buildQueue();
  renderCard();
}
function fromHash() {
  const v = location.hash.slice(1);
  if ([...$("#topic").options].some((o) => o.value === v)) $("#topic").value = v;
  change();
}

$("#topic").innerHTML = `<option value="">All topics</option>
  <optgroup label="By topic">${LINES.map((l) => `<option value="${l.id}">${l.name}</option>`).join("")}</optgroup>
  <optgroup label="By week">${QUESTIONS.map((w) => `<option value="week-${w.week}">Week ${w.week}: ${esc(PLAN[w.week - 1].title)}</option>`).join("")}</optgroup>`;
$("#topic").addEventListener("change", change);
$("#q").addEventListener("input", renderList);
addEventListener("hashchange", fromHash);
renderList();
fromHash();
