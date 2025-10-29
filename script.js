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
    return "Cannot divide by 0";
  } else {
    return num1 / num2;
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

let firstNumber = "";
let mathOperator = "";
let secondNumber = "";
let isFirstNumber = false;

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
  console.log(`Operator: ${mathOperator} = ${operatorTyped}`);
  if (firstNumber != "") {
    mathOperator = operatorTyped;
    isFirstNumber = true;
    display.textContent = mathOperator;
  }
}

function clearDisplay() {
  firstNumber = "";
  secondNumber = "";
  mathOperator = "";
  isFirstNumber = false;
  display.textContent = "";
}

function calculate() {
  if (firstNumber !== "" && secondNumber !== "" && mathOperator) {
    const num1 = parseFloat(firstNumber);
    const num2 = parseFloat(secondNumber);

    const sum = operate(mathOperator, num1, num2);
    display.textContent = sum;
    firstNumber = sum.toString();
    secondNumber = "";
    mathOperator = "";
    isFirstNumber = false;
  }
}
