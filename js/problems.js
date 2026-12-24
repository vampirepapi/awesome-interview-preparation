const solved = store.get(KEYS.problems);
let list = "blind";
const inList = (p) => list === "all" || p[4];
const everything = PROBLEMS.flatMap((c) => c.items);

function visible(items) {
  const q = $("#q").value.trim().toLowerCase(), diff = $("#diff").value, hide = $("#hide").checked;
  return items.filter((p) => inList(p) && (!diff || p[2] === diff) && !(hide && solved.has(p[0])) && p[1].toLowerCase().includes(q));
}

function score() {
  const items = everything.filter(inList), n = items.filter((p) => solved.has(p[0])).length;
  $("#done").textContent = `${n} of ${items.length}`;
  $("#fill").style.width = `${pct(n, items.length)}%`;
  document.querySelectorAll("[data-cat]").forEach((el) => {
    const c = PROBLEMS[el.dataset.cat].items.filter(inList);
    el.textContent = `${c.filter((p) => solved.has(p[0])).length} of ${c.length} solved`;
  });
}

function render() {
  $("#problems").innerHTML = PROBLEMS.map((c, i) => {
    const items = visible(c.items);
    return items.length ? `<details class="block" open><summary><h2>${esc(c.name)}</h2><span class="count" data-cat="${i}"></span></summary>
      <ul>${items.map(([id, title, diff, slug]) => `<li class="prob">
        <label><input type="checkbox" id="p-${id}" data-id="${id}"${solved.has(id) ? " checked" : ""}><span class="sr">Solved ${esc(title)}</span></label>
        <a class="p" href="https://leetcode.com/problems/${slug}/" target="_blank" rel="noopener">${esc(title)}</a>
        <span class="diff ${diff}">${diff}</span>
        <a class="v" href="https://www.youtube.com/results?search_query=${encodeURIComponent(`neetcode ${title}`)}" target="_blank" rel="noopener">Video<span class="sr"> for ${esc(title)}</span></a>
      </li>`).join("")}</ul></details>` : "";
  }).join("") || `<p class="empty">Nothing matches these filters.</p>`;
  score();
}

$("#problems").addEventListener("change", (e) => {
  const id = e.target.dataset.id;
  e.target.checked ? solved.add(id) : solved.delete(id);
  store.set(KEYS.problems, solved);
  score(); // Leave the row in place, so a mis-tap can be undone even with solved ones hidden.
});
for (const b of document.querySelectorAll(".tabs button")) b.addEventListener("click", () => {
  list = b.dataset.list;
  document.querySelectorAll(".tabs button").forEach((x) => x.setAttribute("aria-pressed", x === b));
  render();
});
$("#q").addEventListener("input", render);
$("#diff").addEventListener("change", render);
$("#hide").addEventListener("change", render);
$("#random").addEventListener("click", () => {
  const pool = PROBLEMS.flatMap((c) => visible(c.items)).filter((p) => !solved.has(p[0]));
  if (!pool.length) return alert("No unsolved problems match these filters.");
  const row = $(`#p-${pool[Math.floor(Math.random() * pool.length)][0]}`).closest(".prob");
  row.closest("details").open = true;
  row.scrollIntoView({ block: "center" });
  row.querySelector("a.p").focus();
});
render();
