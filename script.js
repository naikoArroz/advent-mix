const audio = document.getElementById("audio");
const playlistel = document.getElementById("playlist");
const musicnameel = document.getElementById("music-name");
const btnprevious = document.getElementById("btn-previous");
const btnnext = document.getElementById("btn-next");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const allsongs = [

  { title: "Ressurections", file: "music/ressurections.mp3", col: "Celeste" },
  { title: "Heartbeat, Heartbreak", file: "music/heartbeat.mp3", col: "P4"},
  { title: "Signs of Love", file: "music/love.mp3", col: "P4"},
  { title: "Backside of the TV", file: "music/tv.mp3", col: "P4"},
  { title: "Flashing Lights", file: "music/lights.mp3", col: "Like"},
  { title: "Army Dreamers", file: "music/dream.mp3", col: "Fav"},
  { title: "A Cruel Angel's Thesis", file: "music/angel.mp3", col: "Like"},
  { title: "My Alcoholic Friends", file: "music/alcoholic.mp3", col: "Like"},
  { title: "Charlie's Inferno", file: "music/charlie.mp3", col: "Like"},
  { title: "Goddamn", file: "music/damn.mp3", col: "Past"},
  { title: "Headlock", file: "music/lock.mp3", col: "Past"},
  { title: "ロストアンブレラ", file: "music/tsu.mp3", col: "Past"},
  { title: "Tears dont fall", file: "music/mimi.mp3", col: "GF"},



];

const songs = [
  { title: "Ressurections", file: "music/ressurections.mp3", col: "Celeste" },
  
];


let indexnow = 0;
let ctxaudio;
let analyser;
let dataarray;
let issetup = false;

if (audio.paused) {
  ctx.font = "bold 16px monospace";
  ctx.fontSize = "64px";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  ctx.fillText(
    "click to play music",
    canvas.width / 2,
    canvas.height / 2,
    canvas.width,
  );
}

canvas.addEventListener("click", () => {
  
  if (audio.paused) {

    audio.play()

  }else{

    audio.pause()
    
  }

});

canvas.addEventListener("dblclick", () => {
  indexnow = (indexnow + 1) % songs.length;
  playsong(indexnow);
});

canvas.addEventListener("wheel", (event) => {
  const vol = audio.volume;

  if (event.deltaY < 0) {
    audio.volume = Math.min(1, audio.volume + 0.02);
  } else if (event.deltaY > 0) {
    audio.volume = Math.max(0, audio.volume - 0.02);
  }
});


function playsong(index) {
  indexnow = index;
  audio.src = songs[indexnow].file;
  musicnameel.textContent = songs[indexnow].title + " / " + songs[indexnow].col;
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

musicnameel.addEventListener("click", () => {

  if (audio.paused) {

    audio.play()

  }else{

    audio.pause()
    
  }

})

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

  

  let volbarsize = (audio.volume * canvas.height) / 2;

  for (let i = 0; i < dataarray.length; i++) {
    const barHeight = (dataarray[i] / 255) * canvas.height
    ctx.fillStyle = `rgb(${barHeight}, ${barHeight}, ${barHeight})`;
    ctx.fillRect(x, canvas.height - barHeight, barWidth, barHeight);
    x += barWidth + 1;
  }
  ctx.fillRect(canvas.width - 10, 0, 4, volbarsize);
}

audio.src = songs[0].file;
musicnameel.textContent = songs[0].title + " / " + songs[0].col;
audio.volume = 0.25;

const glass = document.querySelector(".magnifying-glass");
const candies = document.querySelectorAll(".object");
const stage = document.querySelector(".stage");

let x = 0;
let y = 0;


stage.addEventListener("mousemove", (event) => { 
    
    const rect = stage.getBoundingClientRect();

    x = event.clientX - rect.left; 
    y = event.clientY - rect.top;

    x = Math.max(0, Math.min(700, x));
    y = Math.max(0, Math.min(408, y));

    glass.style.left = x - 50 + "px";
    glass.style.top = y - 50 + "px";

    stage.className = "stage";

    for (const candy of candies) {

        const desk = document.querySelector(".desk");


        const candyX = candy.offsetLeft + desk.offsetLeft + 40
        const candyY = candy.offsetTop + desk.offsetTop + 40

        if ( Math.abs(x - candyX) < 25 && Math.abs(y - candyY) < 25 ) {
            candy.classList.add("big");
            stage.classList.add("open-" + candy.id);

            if (candy.id === "heartbeat" ) {
              if (!songs.includes(allsongs[3])) {
                songs.push(allsongs[1])
                songs.push(allsongs[2])
                songs.push(allsongs[3])
                showtoast("P4 collection unlocked!")
              }

            }

            if (candy.id === "light" ) {
              if (!songs.includes(allsongs[4])) {
                songs.push(allsongs[4])
                songs.push(allsongs[6])
                songs.push(allsongs[7])
                songs.push(allsongs[8])
                showtoast("Songs I Like collection unlocked!")
              }
              
            }
            
            if (candy.id === "celeste") {

              if (!songs.includes(allsongs[0]))
              {

                songs.push(allsongs[0])
                showtoast("Celeste collection unlocked!")

              }

            }
            if (candy.id === "favs") {

              if (!songs.includes(allsongs[5]))
              {

                songs.push(allsongs[5])
                showtoast("Favorite collection unlocked!")

              }

            }
            if (candy.id === "list") {

              if (!songs.includes(allsongs[9])) {

                songs.push(allsongs[9])
                songs.push(allsongs[10])
                songs.push(allsongs[11])

                showtoast("Past collection unlocked!")

              }

            }
            if (candy.id === "song") {

              if (!songs.includes(allsongs[12])){

                songs.push(allsongs[12])

                showtoast("GF collection unlocked!")

              }

            }

          } else {
            candy.classList.remove("big");
        }
    }
    
});

let timeoutAdvise;

function showtoast(mensagem) {
  const toast = document.getElementById('toast');
  
  toast.textContent = mensagem;
  toast.classList.add('show');

  // Limpa o timer anterior caso o usuário clique várias vezes seguidas
  clearTimeout(timeoutAdvise);

  // Esconde após 3 segundos (3000ms)
  timeoutAdvise = setTimeout(() => {
    toast.classList.remove('show');
  }, 1750);
}