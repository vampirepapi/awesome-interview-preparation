const solved = store.get(KEYS.problems), revise = store.get(KEYS.revise);
let list = "blind";
const everything = PROBLEMS.flatMap((c) => c.items);
const inList = (p) => list === "all" || p[4];
const count = (items) => items.filter((p) => solved.has(p[0])).length;
const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z"/></svg>';
const filtering = () => $("#q").value.trim() || $("#diff").value || $("#show").value;

function visible(items) {
  const q = $("#q").value.trim().toLowerCase(), diff = $("#diff").value, show = $("#show").value;
  return items.filter((p) => inList(p) && (!diff || p[2] === diff) && p[1].toLowerCase().includes(q) &&
    (!show || (show === "todo" ? !solved.has(p[0]) : revise.has(p[0]))));
}

function score() {
  const items = everything.filter(inList);
  $("#done").textContent = count(items);
  $("#total").textContent = items.length;
  $("#fill").style.width = `${pct(count(items), items.length)}%`;
  $("#levels").innerHTML = ["Easy", "Medium", "Hard"].map((d) => {
    const x = items.filter((p) => p[2] === d);
    return `<div><dt class="${d}">${d}</dt><dd>${count(x)} / ${x.length}</dd></div>`;
  }).join("");
  document.querySelectorAll("details[data-cat]").forEach((el) => {
    const s = el.querySelector("summary"), c = PROBLEMS[el.dataset.cat].items.filter(inList);
    while (s.children.length > 1) s.lastElementChild.remove();
    s.insertAdjacentHTML("beforeend", meter(count(c), c.length));
  });
  const p = nextProblem(solved, items);
  $("#next").hidden = !p;
  if (p) { $("#next").textContent = `Next: ${p[1]}`; $("#next").href = leetcode(p); }
}

function render() {
  const next = nextProblem(solved, everything.filter(inList));
  $("#problems").innerHTML = PROBLEMS.map((c, i) => {
    const items = visible(c.items);
    const open = filtering() || c.items.includes(next);
    return items.length ? `<details class="row" data-cat="${i}"${open ? " open" : ""}><summary class="line"><b>${esc(c.name)}</b></summary>
      <ul class="in">${items.map((p) => `<li class="prob">
        <label><input type="checkbox" id="p-${p[0]}" data-id="${p[0]}"${solved.has(p[0]) ? " checked" : ""}><span class="sr">Solved ${esc(p[1])}</span></label>
        <a class="p" href="${leetcode(p)}" target="_blank" rel="noopener">${esc(p[1])}</a>
        <span class="diff ${p[2]}">${p[2]}</span>
        <a class="v" href="https://www.youtube.com/results?search_query=${encodeURIComponent(`neetcode ${p[1]}`)}" target="_blank" rel="noopener">Video<span class="sr"> for ${esc(p[1])}</span></a>
        <button type="button" data-star="${p[0]}" aria-pressed="${revise.has(p[0])}" aria-label="Revise ${esc(p[1])} later" title="Revise later">${STAR}</button>
      </li>`).join("")}</ul></details>` : "";
  }).join("") || `<p class="empty">${$("#show").value === "revise" && !revise.size ? "Nothing starred yet. Use the star on a problem to save it for revision." : "Nothing matches these filters."}</p>`;
  score();
}

$("#problems").addEventListener("change", (e) => {
  const id = e.target.dataset.id;
  e.target.checked ? solved.add(id) : solved.delete(id);
  store.set(KEYS.problems, solved);
  score(); // Rows stay put, so a mis-tap can be undone even while filtering.
});
$("#problems").addEventListener("click", (e) => {
  const b = e.target.closest("[data-star]");
  if (!b) return;
  const id = b.dataset.star, on = !revise.has(id);
  on ? revise.add(id) : revise.delete(id);
  store.set(KEYS.revise, revise);
  b.setAttribute("aria-pressed", on);
});
for (const b of document.querySelectorAll(".tabs button")) b.addEventListener("click", () => {
  list = b.dataset.list;
  document.querySelectorAll(".tabs button").forEach((x) => x.setAttribute("aria-pressed", x === b));
  render();
});
$("#q").addEventListener("input", render);
$("#diff").addEventListener("change", render);
$("#show").addEventListener("change", render);
$("#random").addEventListener("click", () => {
  const pool = visible(everything).filter((p) => !solved.has(p[0]));
  if (!pool.length) return alert("No unsolved problems match these filters.");
  const row = document.getElementById(`p-${pool[Math.floor(Math.random() * pool.length)][0]}`).closest(".prob");
  row.closest("details").open = true;
  row.scrollIntoView({ block: "center" });
  row.querySelector(".p").focus();
});
render();
addEventListener("pageshow", (e) => e.persisted && location.reload()); // Pick up ticks made in the plan.
