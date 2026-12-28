const chapters = [
  { title: 'A mango<br>in the river', text: 'Long ago, a troop of monkeys lived in a mango tree beside a wide river. Their king reminded everyone: leave no fruit behind, or it may drift downstream.' },
  { title: 'A friend<br>in danger', text: 'One ripe mango slipped into the water and floated to a distant palace. When the king there came looking, the troop was suddenly in danger.' },
  { title: 'A brave<br>bridge', text: 'The Monkey King stretched himself from the tree to the far bank so the troop could cross safely. His courage gave everyone a path to safety.' }
];
let current = 0;
const title = document.querySelector('#storyTitle');
const body = document.querySelector('#storyText');
function showChapter(index) {
  current = (index + chapters.length) % chapters.length;
  title.innerHTML = chapters[current].title;
  body.textContent = chapters[current].text;
  document.querySelector('#chapterNo').textContent = String(current + 1).padStart(2, '0');
  document.querySelector('#stepLabel').textContent = `${current + 1} / ${chapters.length}`;
  document.querySelector('#progressBar').style.width = `${((current + 1) / chapters.length) * 100}%`;
}
document.querySelector('#next').addEventListener('click', () => showChapter(current + 1));
document.querySelector('#prev').addEventListener('click', () => showChapter(current - 1));
const scene = document.querySelector('#scene');
const stories = {
  monkey: 0,
  friends: 1,
  mango: 0
};
scene.querySelectorAll('[data-story]').forEach(item => item.addEventListener('click', () => showChapter(stories[item.dataset.story])));
let dragging = false, startX = 0, rotation = 0;
scene.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; dragging = true; startX = e.clientX; scene.setPointerCapture(e.pointerId); });
scene.addEventListener('pointermove', e => {
  if (!dragging) return;
  rotation = Math.max(-7, Math.min(7, rotation + (e.clientX - startX) * .025));
  startX = e.clientX;
  scene.style.transform = `perspective(900px) rotateY(${rotation}deg) scale(1.015)`;
});
scene.addEventListener('pointerup', () => dragging = false);
document.querySelector('#resetView').addEventListener('click', () => { rotation = 0; scene.style.transform = ''; });
