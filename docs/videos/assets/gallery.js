const films = Array.from(document.querySelectorAll(".film"));
const dialog = document.querySelector("dialog"),
  video = document.querySelector("video");
const byId = (id) => document.getElementById(id);
let current = 0,
  continuous = false;
function play(index) {
  current = index;
  const film = films[index];
  byId("title").textContent = film.dataset.title;
  byId("download").href = film.href;
  byId("back").disabled = !index;
  byId("next").disabled = index === films.length - 1;
  video.poster = film.querySelector("img").src;
  video.src = film.href;
  if (!dialog.open) dialog.showModal();
  video.play().catch(() => video.focus());
}
films.forEach(
  (film, i) =>
    (film.onclick = (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      continuous = false;
      play(i);
    }),
);
byId("all").onclick = () => {
  continuous = true;
  play(0);
};
byId("close").onclick = () => dialog.close();
dialog.onclose = () => video.pause();
byId("next").onclick = () => play(current + 1);
byId("back").onclick = () => play(current - 1);
video.onended = () => {
  if (continuous && current < films.length - 1) play(current + 1);
};
