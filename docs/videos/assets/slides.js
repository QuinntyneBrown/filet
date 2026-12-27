const sections = Array.from(document.querySelectorAll("section"));
const nav = document.createElement("nav");
document.body.append(nav);
for (const [j, s] of sections.entries()) {
  const a = document.createElement("a");
  a.href = "#" + (j + 1);
  a.textContent = s.getAttribute("aria-label");
  nav.append(a);
}
function show() {
  const n =
    Number(
      location.hash.slice(1) ||
        new URLSearchParams(location.search).get("slide"),
    ) || 1;
  sections.forEach((s, j) => {
    s.hidden = n !== j + 1;
    if (s.hidden) nav.children[j].removeAttribute("aria-current");
    else nav.children[j].setAttribute("aria-current", "step");
  });
}
window.onhashchange = show;
show();
