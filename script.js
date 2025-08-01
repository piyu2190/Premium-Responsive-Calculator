const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (value === "C") {
      display.value = "";
    } else if (value === "⌫") {
      display.value = display.value.slice(0, -1);
    } else if (value === "=") {
      try {
        const sanitized = display.value
          .replace(/×/g, "*")
          .replace(/÷/g, "/");
        // You may later upgrade to a safer parser instead of eval
        display.value = eval(sanitized);
      } catch (e) {
        display.value = "Error";
      }
    } else {
      if (display.value === "Error") display.value = "";
      display.value += value;
    }
  });
});
