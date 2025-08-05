let intervalo = null;
let tiempoRestante = 0;
let fin = false;

const colores = ["finAzul", "finAmarillo", "finRojo", "finVerde"];
let varColor = 0;

const display = document.getElementById("display");
const inputSeconds = document.getElementById("seconds");
const inputMinutes = document.getElementById("minutes");
const inputHours = document.getElementById("hours");
const start = document.getElementById("start");
const pause = document.getElementById("pause");
const reset = document.getElementById("reset");
const alarmSound = document.getElementById("alarmSound");

const botonStart = document.getElementById("start");
const botonPause = document.getElementById("pause");

function mostrarTiempo(segundos) {
  const horas = Math.floor(segundos / 3600);
  const minutos = Math.floor((segundos % 3600) / 60);
  const segundosRestantes = segundos % 60;

  display.textContent = `${String(horas).padStart(2, "0")}:${String(
    minutos
  ).padStart(2, "0")}:${String(segundosRestantes).padStart(2, "0")}`;
}

start.addEventListener("click", () => {
  botonStart.classList.add("clicked");
  botonPause.classList.remove("clicked");

  botonStart.disabled = true;
  botonPause.disabled = false;

  if (!intervalo) {
    if (tiempoRestante === 0) {
      const seconds = parseInt(inputSeconds.value) || 0;
      const minutes = parseInt(inputMinutes.value) || 0;
      const hours = parseInt(inputHours.value) || 0;

      if (seconds <= 0 && minutes <= 0 && hours <= 0) {
        alert("Pon un tiempo válido");
        botonStart.disabled = false;
        return;
      }

      if (seconds > 9999 || minutes > 9999 || hours >= 999) {
        alert(
          "Has excedido el tiempo máximo del temporizador, prueba números más pequeños"
        );
        botonStart.disabled = false;
        return;
      }

      tiempoRestante = hours * 3600 + minutes * 60 + seconds;
    }

    intervalo = setInterval(() => {
      if (tiempoRestante <= 0) {
        clearInterval(intervalo);
        intervalo = null;

        botonStart.classList.remove("clicked");
        botonPause.classList.remove("clicked");

        botonStart.disabled = false;
        botonPause.disabled = true;

        alarmSound.currentTime = 0;
        alarmSound.loop = true;
        alarmSound.play();

        fin = true;
        varColor = 0;

        const colorInterval = setInterval(() => {
          if (!fin) {
            clearInterval(colorInterval);
            colores.forEach((color) => display.classList.remove(color));
            return;
          }

          colores.forEach((color) => display.classList.remove(color));
          display.classList.add(colores[varColor]);

          varColor++;
          if (varColor >= colores.length) {
            varColor = 0;
          }
        }, 500);
      } else {
        tiempoRestante--;
        mostrarTiempo(tiempoRestante);
      }
    }, 1000);
  }
});

pause.addEventListener("click", () => {
  botonStart.classList.remove("clicked");
  botonPause.classList.add("clicked");

  botonStart.disabled = false;
  botonPause.disabled = true;

  clearInterval(intervalo);
  intervalo = null;

  alarmSound.pause();
  alarmSound.currentTime = 0;
});

reset.addEventListener("click", () => {
  botonStart.classList.remove("clicked");
  botonPause.classList.remove("clicked");

  clearInterval(intervalo);
  intervalo = null;
  tiempoRestante = 0;
  mostrarTiempo(0);
  inputSeconds.value = "";
  inputMinutes.value = "";
  inputHours.value = "";

  botonStart.disabled = false;
  botonPause.disabled = true;

  alarmSound.pause();
  alarmSound.currentTime = 0;

  fin = false;

  colores.forEach((color) => display.classList.remove(color));
});

mostrarTiempo(0);
