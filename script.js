const display = document.getElementById("display");

const buttons = document.querySelectorAll(".btn");
const specialButtons = document.querySelectorAll(".special");
const equalBtn = document.querySelector(".equal");

let lastOperator = "";
let lastNumber = "";

// Number buttons and AC
buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent;

        if (value === "AC") {
            display.value = "";
            lastOperator = "";
            lastNumber = "";
        } else {
            display.value += value;
        }
    });
});

// Operator buttons
specialButtons.forEach(button => {
    button.addEventListener("click", () => {
        display.value += button.textContent;
    });
});

// Equals button
equalBtn.addEventListener("click", () => {
    try {

        const expression = display.value;

        // If display already contains an operation
        if (/[+\-*/]/.test(expression)) {

            const match = expression.match(/([+\-*/])(\d+\.?\d*)$/);

            if (match) {
                lastOperator = match[1];
                lastNumber = match[2];
            }

            display.value = eval(expression);
        }
        // If user presses = again
        else if (lastOperator && lastNumber) {

            display.value = eval(
                display.value + lastOperator + lastNumber
            );
        }

    } catch {
        display.value = "Error";
    }
});