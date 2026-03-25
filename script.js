const DEFAULT_VALUES = {
  MAGREZA: 18.5,
  NORMAL: 24.9,
  SOBREPESO: 29.9,
  OBESIDADE: 30,
};
const weight = document.getElementById("weight");
const height = document.getElementById("height");

weight.addEventListener("focusout", (_event) => {
  const weightValue = parseFloat(weight.value);

  if (isNaN(weightValue) || weightValue <= 0) {
    document
      .getElementById("error-notification-weight")
      .classList.remove("d-none");
    document.getElementById("error-notification-weight").textContent =
      "Por favor, insira um peso válido.";
    return;
  }

  document.getElementById("error-notification-weight").classList.add("d-none");
});

height.addEventListener("focusout", (_event) => {
  const heightValue = parseFloat(height.value) / 100;

  if (isNaN(heightValue) || heightValue <= 0) {
    document
      .getElementById("error-notification-height")
      .classList.remove("d-none");
    document.getElementById("error-notification-height").textContent =
      "Por favor, insira uma altura válida.";
    return;
  }

  document.getElementById("error-notification-height").classList.add("d-none");
});
function getIMCClassification(imc) {
  if (imc < DEFAULT_VALUES.MAGREZA) {
    return "Magreza";
  } else if (imc < DEFAULT_VALUES.NORMAL) {
    return "Normal";
  } else if (imc < DEFAULT_VALUES.SOBREPESO) {
    return "Sobrepeso";
  } else {
    return "Obesidade";
  }
}

function calculateIMC(event) {
  event.preventDefault();
  const weight = parseFloat(document.getElementById("weight").value);
  const height = parseFloat(document.getElementById("height").value) / 100;

  const imc = weight / (height * height);
  console.log(imc);
  document.getElementById("result").classList.remove("d-none");
  document.getElementById("result").textContent =
    `IMC: ${imc.toFixed(2)} - Classificação: ${getIMCClassification(imc)}`;
}
