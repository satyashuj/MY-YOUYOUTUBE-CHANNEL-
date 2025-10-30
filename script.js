const openBtn = document.getElementById("openBtn");
const envelope = document.querySelector(".envelope");

openBtn.addEventListener("click", () => {
  envelope.classList.toggle("open");
  if (envelope.classList.contains("open")) {
    openBtn.textContent = "Close";
  } else {
    openBtn.textContent = "Open";
  }
});
