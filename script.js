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

function operate(op, a, b) {
  let res;
  switch (op) {
    case 'plus':
      res = add(a, b);
      break;
  
    case 'minus':
      res = subtract(a, b);
      break;

    case 'multiply':
      res = multiply(a, b);
      break;

    case 'divide':
      res = divide(a, b);
      break;

    default:
      break;
  }
  return res;
}

let op = '';
let opn = '';
let nums = [];

const calc = document.querySelector("#calc");
const display = document.querySelector('#display');

calc.addEventListener("click", (e) => {
  const ops = ['plus', 'minus', 'multiply', 'divide'];
  const btn = e.target.closest('.cell');
  console.log(btn.id);
  if (btn.id == 'clear') {
    display.textContent = '';
    nums = [];
  } else if (btn.id == 'delete') {
    display.textContent = display.textContent.slice(0, -1);
  } else if (btn.id == 'equal') {
    const i = display.textContent.indexOf(opn);
    const b = +display.textContent.slice(i+1);
    const a = nums.pop();
    const res = operate(op, a, b);
    nums.push(res);
    display.textContent = res;
  } else if (ops.includes(btn.id)) {
    op = btn.id;
    opn = btn.textContent;
    const num = +display.textContent;
    nums.push(num);
    display.textContent += btn.textContent;
  }
  else display.textContent += btn.textContent;
});
