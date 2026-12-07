// js/main.js
// If you see this message in the console (F12), the script is linked correctly.
console.log("main.js loaded ✅");

const button = document.getElementById("hello-btn");
const output = document.getElementById("js-output");
let clicks = 0;

if (button) {
  button.addEventListener("click", () => {
    clicks++;
    output.textContent = `JavaScript works! You clicked ${clicks} time(s).`;
  });
}
