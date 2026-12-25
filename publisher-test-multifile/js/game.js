const scoreNode = document.querySelector("#score");
const target = document.querySelector("#target");
const reset = document.querySelector("#reset");
const statusNode = document.querySelector("#status");
let score = 0;
const clickSound = new Audio("audio/sonido%20de%20prueba.wav");

fetch("data/config.json")
  .then((response) => {
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  })
  .then((config) => {
    document.title = config.title;
    statusNode.textContent = `Configuración cargada: ${config.testLabel}`;
  })
  .catch((error) => {
    statusNode.textContent = `ERROR cargando data/config.json: ${error.message}`;
    statusNode.style.color = "#ff9b9b";
  });

target.addEventListener("click", async () => {
  score += 1;
  scoreNode.textContent = String(score);
  try {
    clickSound.currentTime = 0;
    await clickSound.play();
  } catch (_) {
    statusNode.textContent = "Puntuación correcta; el navegador no ha reproducido el audio.";
  }
});

reset.addEventListener("click", () => {
  score = 0;
  scoreNode.textContent = "0";
});
