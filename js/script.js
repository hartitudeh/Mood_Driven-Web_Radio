// const buttons = document.querySelectorAll(".mood-buttons button");
// const player = document.getElementById("music-player");
// const title = document.getElementById("mood-title");

// buttons.forEach(btn => {
//   btn.addEventListener("click", () => {
//     const mood = btn.dataset.mood;
//     setMood(mood);
//   });
// });

// function setMood(mood) {
//   document.body.className = mood;
//   title.textContent = `Current Mood: ${capitalize(mood)}`;
//   player.src = `music/${mood}.mp3`;
//   player.play();
//   localStorage.setItem("lastMood", mood);
// }

// function capitalize(str) {
//   return str.charAt(0).toUpperCase() + str.slice(1);
// }

// Load saved mood on page load
// const savedMood = localStorage.getItem("lastMood");
// if (savedMood) {
//   setMood(savedMood);
// }


// NEW JS CODE
const buttons = document.querySelectorAll(".mood-buttons button");
const player = document.getElementById("music-player");
const title = document.getElementById("mood-title");

// Canvas visualizer setup
const canvas = document.getElementById("visualizer");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let audioCtx, analyser, source, dataArray;

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const mood = btn.dataset.mood;
    setMood(mood);
  });
});

function setMood(mood) {
  document.body.className = mood;
  title.textContent = `Current Mood: ${capitalize(mood)}`;
  player.src = `music/${mood}.mp3`;
  player.play();
  localStorage.setItem("lastMood", mood);

  if (!audioCtx) {
    setupVisualizer();
  }
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function setupVisualizer() {
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  analyser = audioCtx.createAnalyser();
  source = audioCtx.createMediaElementSource(player);
  source.connect(analyser);
  analyser.connect(audioCtx.destination);

  analyser.fftSize = 256;
  const bufferLength = analyser.frequencyBinCount;
  dataArray = new Uint8Array(bufferLength);

  draw();
}

function draw() {
  requestAnimationFrame(draw);

  analyser.getByteFrequencyData(dataArray);

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const barWidth = (canvas.width / dataArray.length) * 2.5;
  let barHeight;
  let x = 0;

  for (let i = 0; i < dataArray.length; i++) {
    barHeight = dataArray[i];
    ctx.fillStyle = `rgb(${barHeight + 100},50,${200 - barHeight})`;
    ctx.fillRect(x, canvas.height - barHeight, barWidth, barHeight);
    x += barWidth + 1;
  }
}

// Load saved mood
const savedMood = localStorage.getItem("lastMood");
if (savedMood) {
  setMood(savedMood);
}
