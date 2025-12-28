const button = document.getElementById("checkHoroscope");
const result = document.getElementById("result");

const fortunes = [
  "Hoje é um ótimo dia para tentar algo novo ✨",
  "Uma surpresa agradável está a caminho 🌟",
  "Confie mais em si mesmo 💪",
  "Boas energias cercam suas decisões 💫",
  "Alguém especial pode te procurar hoje 💌"
];

button.addEventListener("click", () => {
  const month = document.getElementById("month").value;

  if (month === "") {
    result.textContent = "Por favor, selecione um mês.";
    return;
  }

  let sign = "";

  if (month === "janeiro") sign = "♑ Capricórnio";
  else if (month === "fevereiro") sign = "♒ Aquário";
  else if (month === "marco") sign = "♓ Peixes";
  else if (month === "abril") sign = "♈ Áries";
  else if (month === "maio") sign = "♉ Touro";
  else if (month === "junho") sign = "♊ Gêmeos";
  else if (month === "julho") sign = "♋ Câncer";
  else if (month === "agosto") sign = "♌ Leão";
  else if (month === "setembro") sign = "♍ Virgem";
  else if (month === "outubro") sign = "♎ Libra";
  else if (month === "novembro") sign = "♏ Escorpião";
  else if (month === "dezembro") sign = "♐ Sagitário";

  const randomIndex = Math.floor(Math.random() * fortunes.length);
  const fortune = fortunes[randomIndex];

  result.textContent = `${sign}: ${fortune}`;
});
