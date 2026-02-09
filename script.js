let scale = 1;
let clicks = 0;
const finalStep = 4;

const startBtn = document.getElementById("startBtn");
const startScreen = document.getElementById("startScreen");
const mainContent = document.getElementById("mainContent");

const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");
const gif = document.querySelector(".global-gif");

let finished = false;

const yesTexts = [
  "Sí 💖",
  "Sí, obvio 😍",
  "Síiii ❤️",
  "Ya pues sí 🥰",
  "SÍ O SÍ 😳❤️"
];

const noTexts = [
  "No 😢",
  "Joxis 🤨",
  "Come mrd",
  "si tanto insistes...",
  "SÍ O SÍ 😳❤️"
];

// Pasar de la intro
startBtn.addEventListener("click", () => {
  startScreen.style.display = "none";
  mainContent.style.display = "block";
});


// FINAL
function goToEnd() {
  mainContent.classList.add("final-pop");
  if (finished) return;
  finished = true;

  // Cambiar GIF
  gif.src = "https://media1.tenor.com/m/IwxAheo0f6AAAAAd/scorbunny-pokemon.gif";
  gif.classList.add("scorbunny");

 document.querySelector(".buttons").classList.add("hide");


  // Cambiar texto principal
  document.querySelector("#mainContent h1").textContent =
    "ENTONCES ES UN SÍ 🥺❤️";

  // Texto final
  const finalText = document.createElement("p");
  finalText.textContent = "YEYYYY";
  finalText.style.fontSize = "1.3rem";
  mainContent.appendChild(finalText);
  setInterval(createHeart, 100);

}

// BOTÓN NO (sigue cambiando)
noBtn.addEventListener("click", () => {
  if (finished) return;

  clicks++;

if (clicks >= finalStep) {
  yesBtn.textContent = "SÍ O SÍ 😳❤️";
  noBtn.textContent = "SÍ O SÍ 😳❤️";

  // 👇 SOLO AQUÍ se vuelve rosado
  noBtn.style.background = "#ff4d6d";
  noBtn.style.color = "white";

  // Ambos botones terminan
  yesBtn.onclick = goToEnd;
  noBtn.onclick = goToEnd;
  
noBtn.style.transform = yesBtn.style.transform;
  
  return;
}



  yesBtn.textContent = yesTexts[clicks];
  noBtn.textContent = noTexts[clicks];

  scale += 0.35;
  yesBtn.style.transform = `scale(${scale})`;
});

// BOTÓN SÍ
yesBtn.addEventListener("click", goToEnd);


function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.textContent = "❤️";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 15 + 15 + "px";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 4000);
}
