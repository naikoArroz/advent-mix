const audio = document.getElementById("audio");
const playlistel = document.getElementById("playlist");
const musicnameel = document.getElementById("music-name");
const btnprevious = document.getElementById("btn-previous");
const btnnext = document.getElementById("btn-next");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const songs = [
  { title: "Ressurections - Celeste OST", file: "music/ressurections.mp3" },
  {
    title: "Heartbeat, Heartbreak - Persona 4 OST",
    file: "music/heartbeat.mp3",
  },
];

let indexnow = 0;
let ctxaudio;
let analyser;
let dataarray;
let issetup = false;

canvas.addEventListener('click', () => {

  let acted = false

  if (audio.paused && !acted) {

    audio.play()
    acted = true;

  }
  if (audio.play && !acted) {

    audio.pause()
    acted = true

  }

})

canvas.addEventListener('dblclick', () => {

  indexnow = (indexnow + 1) % songs.length;
  playsong(indexnow);

})

canvas.addEventListener('wheel', (event) => {

  const vol = audio.volume 

  if (event.deltaY < 0) {

    audio.volume = Math.min(1, audio.volume + 0.02)

  } else if (event.deltaY > 0) {

    audio.volume = Math.max(0, audio.volume - 0.02)

  }
  


})


songs.forEach((song, index) => {
  const li = document.createElement("li");
  li.textContent = song.title;
  li.style.cursor = "pointer";
  li.addEventListener("click", () => playsong(index));
  playlistel.appendChild(li);
});

function playsong(index) {
  indexnow = index;
  audio.src = songs[indexnow].file;
  musicnameel.textContent = songs[indexnow].title;
  audio.play();
}

btnnext.addEventListener("click", () => {
  indexnow = (indexnow + 1) % songs.length;
  playsong(indexnow);
});

btnprevious.addEventListener("click", () => {
  indexnow = (indexnow - 1 + songs.length) % songs.length;
  playsong(indexnow);
});

audio.addEventListener("ended", () => {
  indexnow = (indexnow + 1) % songs.length;
  playsong(indexnow);
});

audio.addEventListener("play", () => {
  if (!issetup) {
    ctxaudio = new (window.AudioContext || window.webkitAudioContext)();
    analyser = ctxaudio.createAnalyser();
    analyser.fftSize = 256;

    const source = ctxaudio.createMediaElementSource(audio);
    source.connect(analyser);
    analyser.connect(ctxaudio.destination);

    dataarray = new Uint8Array(analyser.frequencyBinCount);
    issetup = true;
  }

  if (ctxaudio.state === "suspended") {
    ctxaudio.resume();
  }

  draw();
});

function draw() {
  if (audio.paused) return;

  requestAnimationFrame(draw);

  analyser.getByteFrequencyData(dataarray);
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const barWidth = (canvas.width / dataarray.length) * 2.5;
  let x = 0;

  for (let i = 0; i < dataarray.length; i++) {
    const barHeight = dataarray[i];
    ctx.fillStyle = `rgb(${barHeight}, ${barHeight}, ${barHeight})`;
    ctx.fillRect(x, canvas.height - barHeight, barWidth, barHeight);
    x += barWidth + 1;
  }
}

audio.src = songs[0].file;
musicnameel.textContent = songs[0].title;
