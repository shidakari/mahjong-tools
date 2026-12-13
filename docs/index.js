import init, { greet } from "./pkg/hello_wasm.js";

init().then(() => {
  document.getElementById("button").addEventListener("click", () => {
    const name = document.getElementById("name").value;
    const result = greet(name);

    document.getElementById("result").textContent = result;
  });
});