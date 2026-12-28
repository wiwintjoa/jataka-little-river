const film = document.querySelector('#film');
const heading = document.querySelector('#heading');
const caption = document.querySelector('#caption');
const chapter = document.querySelector('.chapter');
const bar = document.querySelector('#bar');
const time = document.querySelector('#time');
const playButton = document.querySelector('#play');
const scenes = [
  { at: 0, title: 'A mango in the river', text: 'Long ago, a troop of monkeys lived beside a wide, winding river.' },
  { at: 8, title: 'A friend in danger', text: 'A ripe mango drifted downstream. Soon, trouble came searching for the little troop.' },
  { at: 16, title: 'A brave bridge', text: 'The Monkey King stretched across the river, making a path so every friend could reach safety.' }
];
let elapsed = 0, timer = null, playing = false;
function draw() {
  const scene = scenes[Math.min(2, Math.floor(elapsed / 8))];
  const index = scenes.indexOf(scene);
  heading.textContent = scene.title;
  caption.textContent = scene.text;
  chapter.textContent = `${String(index + 1).padStart(2, '0')}  /  03`;
  film.classList.toggle('part-2', index === 1);
  film.classList.toggle('part-3', index === 2);
  bar.style.width = `${Math.min(100, elapsed / 24 * 100)}%`;
  time.textContent = `00:${String(Math.floor(elapsed)).padStart(2, '0')}`;
}
function pause() { playing = false; clearInterval(timer); timer = null; document.body.classList.remove('playing'); playButton.textContent = '▶'; }
function play() {
  if (elapsed >= 24) elapsed = 0;
  playing = true; document.body.classList.add('playing'); playButton.textContent = 'Ⅱ'; draw();
  timer = setInterval(() => { elapsed++; draw(); if (elapsed >= 24) pause(); }, 1000);
}
document.querySelector('#start').addEventListener('click', play);
playButton.addEventListener('click', () => playing ? pause() : play());
document.querySelector('#restart').addEventListener('click', () => { pause(); elapsed = 0; draw(); play(); });
draw();
