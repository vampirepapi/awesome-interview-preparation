function render() {
  const q = $("#q").value.trim().toLowerCase(), free = $("#free").checked;
  $("#list").innerHTML = RESOURCES.map((t) => {
    const groups = t.groups.map((g) => {
      const items = g.items.filter((r) => !(free && r.paid) &&
        [r.title, r.note, r.kind, r.paid ? "paid" : "free", g.name, t.name].join(" ").toLowerCase().includes(q));
      return items.length ? `<h3>${esc(g.name)}</h3><ul class="links">${items.map(resourceLink).join("")}</ul>` : "";
    }).join("");
    const [a, b] = t.weeks;
    return groups && `<h2 class="stage" style="--c:var(--${t.id})">${esc(t.name)}<span>${a === b ? `Week ${a}` : `Weeks ${a} to ${b}`}</span></h2>
      <div class="row"><div class="in" style="border:0">${groups}</div></div>`;
  }).join("") || `<p class="empty">No resources match. Try a shorter search${free ? ", or include paid ones" : ""}.</p>`;
}
$("#q").addEventListener("input", render);
$("#free").addEventListener("change", render);
render();
