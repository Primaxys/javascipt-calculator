// Buttons for each number
const one = document.getElementById("1");
const two = document.getElementById("2");
const three = document.getElementById("3");
const four = document.getElementById("4");
const five = document.getElementById("5");
const six = document.getElementById("6");
const seven = document.getElementById("7");
const eight = document.getElementById("8");
const nine = document.getElementById("9");
const zero = document.getElementById("0");

// Buttons for each operator
const addition = document.getElementById("addition");
const subtract = document.getElementById("subtract");
const multiply = document.getElementById("multiply");
const divide = document.getElementById("divide");
const modulo = document.getElementById("modulo");
const clear = document.getElementById("clear");
const equals = document.getElementById("equals");
const decimal = document.getElementById("decimals");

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

// Global Variables to store the first number, second number, and the math operator.
let firstNumber;
let mathOperator;
let secondNumber;

// The operate function calls the specific operator to be calculated on the numbers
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

const display = document.querySelector("#result");

// This function appends the numbers to the screen of the calculator
function populateDisplay(numberTyped) {
  firstNumber = display.textContent;
  display.textContent = parseInt(firstNumber + numberTyped);
}

// This function appends an operator to the screen of the calculator
function setOperator(operatorTyped) {
  mathOperator = display.textContent;
  display.textContent = (mathOperator + operatorTyped).toString();
}

// Event listeners for each number button
one.addEventListener("click", () => {
  populateDisplay(1);
});

two.addEventListener("click", () => {
  populateDisplay(2);
});

three.addEventListener("click", () => {
  populateDisplay(3);
});

four.addEventListener("click", () => {
  populateDisplay(4);
});

five.addEventListener("click", () => {
  populateDisplay(5);
});

six.addEventListener("click", () => {
  populateDisplay(6);
});

seven.addEventListener("click", () => {
  populateDisplay(7);
});

eight.addEventListener("click", () => {
  populateDisplay(8);
});

nine.addEventListener("click", () => {
  populateDisplay(9);
});

zero.addEventListener("click", () => {
  populateDisplay(0);
});

clear.addEventListener("click", () => {
  clearDisplay();
});

function clearDisplay() {
  display.textContent = "";
}

// Event listeners for each operator

addition.addEventListener("click", () => {
  setOperator("+");
});

subtract.addEventListener("click", () => {
  setOperator("-");
});

divide.addEventListener("click", () => {
  setOperator("/");
});

multiply.addEventListener("click", () => {
  setOperator("*");
});
