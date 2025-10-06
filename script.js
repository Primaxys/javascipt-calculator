// Basic math operators for the calculator
function addNumber(num1, num2) {
  return num1 + num2;
}

function subtractNumber(num1, num2) {
  return num1 - num2;
}

function multiplyNumber(num1, num2) {
  return num1 * num2;
}

function divideNumber(num1, num2) {
  return num1 / num2;
}

const firstNumber = "";
const mathOperator = "";
const secondNumber = "";

function operate(operator, num1, num2) {
  if (operator == "+") {
    return add(num1, num2);
  } else if (operator == "-") {
    return subtract(num1, num2);
  } else if (operator == "*") {
    return multiply(num1, num2);
  } else if (operator == "/") {
    return divide(num1, num2);
  }
}

// This is the part where i'm stuck, Creating the function that'll display the numbers on the screen of the calculator.

const display = document.querySelector("#result");
const buttons = document.querySelectorAll("[id]");

buttons.forEach((btn) => {
  btn.addEventListener("click", function () {
    inputNumber(this.id);
  });
});

const inputNumber = (number) => {
  const screenNumber = display.textContent;
  if (screenNumber.length < 16)
    // limiting the number that can be inserted so you dont excede the limit and get something like 3.333333333333333e+21
    display.textContent = parseInt(screenNumber + number).toString();
};
