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
  if (num2 === 0) {
    return "ERROR";
  } else {
    return (num1 / num2).toFixed(2);
  }
}

function modulusCalc(num1, num2) {
  return num1 % num2;
}

// The operate function calls the specific operator to be calculated on the numbers
function operate(operator, num1, num2) {
  switch (operator) {
    case "+":
      return addNumber(num1, num2);

    case "-":
      return subtractNumber(num1, num2);

    case "*":
      return multiplyNumber(num1, num2);

    case "/":
      return divideNumber(num1, num2);

    case "%":
      return modulusCalc(num1, num2);
  }
}

const display = document.querySelector("#result");

// Global Variables to store the first number, second number and the math operator
let firstNumber = "";
let mathOperator = "";
let secondNumber = "";

// Tracker Variable
let isFirstNumber = false;

let result = "";

function populateDisplay(numberTyped) {
  if (!isFirstNumber) {
    firstNumber += numberTyped;
    display.textContent = firstNumber;
  } else {
    secondNumber += numberTyped;
    display.textContent = secondNumber;
  }
}

function setOperator(operatorTyped) {
  if (firstNumber != "") {
    if (result !== null) {
      calculate();
    }

    if (secondNumber !== "" && mathOperator) {
      calculate();
    }

    mathOperator = operatorTyped;
    isFirstNumber = true;
    display.textContent = mathOperator;
  }
}

function addDecimal() {
  if (isFirstNumber) {
    if (!secondNumber.includes(".")) {
      secondNumber += ".";
      display.textContent = secondNumber;
    }
  } else {
    if (!firstNumber.includes(".")) {
      firstNumber += ".";
      display.textContent = firstNumber;
    }
  }
}

function clearDisplay() {
  firstNumber = "";
  secondNumber = "";
  mathOperator = "";
  result = "";
  display.textContent = "";
  isFirstNumber = false;
}

function calculate() {
  if (firstNumber !== "" && secondNumber !== "" && mathOperator) {
    const num1 = parseFloat(firstNumber);
    const num2 = parseFloat(secondNumber);

    result = operate(mathOperator, num1, num2);
    display.textContent = result;
    firstNumber = result.toString();
    secondNumber = "";
    mathOperator = "";
    isFirstNumber = false;
  }
}
