const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
const title = (f) => f.replace(/^\d+-/, "").replace(".md", "").replace(/-/g, " ");

async function show(f) {
  document.querySelectorAll("nav button").forEach((b) => b.classList.toggle("on", b.dataset.id === f));
  try { localStorage.setItem("topic", f); } catch {}
  const md = await (await fetch(`topics/${f}`)).text();
  $("#view").innerHTML = `<div class="card">${marked.parse(md)}</div>`;
}

(async () => {
  const { docs } = await (await fetch("manifest.json")).json();
  $("#tabs").innerHTML = docs.map((f) => `<button data-id="${f}">${esc(title(f))}</button>`).join("");
  $("#tabs").onclick = (e) => e.target.dataset.id && show(e.target.dataset.id);
  let start = docs[0];
  try { start = localStorage.getItem("topic") || start; } catch {}
  show(docs.includes(start) ? start : docs[0]);
})();
