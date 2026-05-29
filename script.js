const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

buttons.forEach(button => {
  button.addEventListener("click", function () {

    const value = button.textContent;

    // Clear button
    if (value === "C") {
      display.value = "";
      return;
    }

    // Equals button
    if (value === "=") {
      display.value = eval(display.value);
      return;
    }

    // Normal buttons
    display.value += value;

  });
});