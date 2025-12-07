function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  return a / b;
}

let a, b, op;

function operate(op, a, b) {
  let res;
  switch (op) {
    case '+':
      res = add(a, b);
      break;
  
    case '-':
      res = subtract(a, b);
      break;

    case '*':
      res = multiply(a, b);
      break;

    case '/':
      res = divide(a, b);
      break;

    default:
      break;
  }
  return res;
}
