"use strict";
const btn = document.querySelectorAll(".show-modal");
const modal = document.querySelector(".modal");
const close = document.querySelector(".close-modal");
const overlay = document.querySelector(".overlay");
console.log(btn);
for (let i = 0; i < btn.length; i++) {
  btn[i].addEventListener("click", () => {
    modal.classList.remove("hidden");
    overlay.classList.remove("hidden");
  });
}
close.addEventListener("click", () => {
  modal.classList.add("hidden");
  overlay.classList.add("hidden");
});
overlay.addEventListener("click", () => {
  modal.classList.add("hidden");
  overlay.classList.add("hidden");
});
document.addEventListener("keydown", (event) => {
  console.log(event);
  if (event.key === "Escape") {
    modal.classList.add("hidden");
    overlay.classList.add("hidden");
  }
});
