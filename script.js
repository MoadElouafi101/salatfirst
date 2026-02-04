const countdownEl = document.getElementById("countdown");

const pad = (value) => String(value).padStart(2, "0");

let remainingSeconds = 1 * 60 * 60 + 9 * 60 + 55;

const tick = () => {
  if (!countdownEl) return;
  if (remainingSeconds <= 0) {
    remainingSeconds = 1 * 60 * 60 + 9 * 60 + 55;
  }
  const hours = Math.floor(remainingSeconds / 3600);
  const minutes = Math.floor((remainingSeconds % 3600) / 60);
  const seconds = remainingSeconds % 60;
  countdownEl.textContent = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  remainingSeconds -= 1;
};

setInterval(tick, 1000);
tick();
