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
  let res = 0;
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
  return +res.toFixed(6);
}

let op = '';
let a, b;
let opflag = false;
let eqflag = false;

const calc = document.querySelector("#calc");
const display1 = document.querySelector('#display1');
const display2 = document.querySelector('#display2');

calc.addEventListener("click", (e) => {
  const ops = ['plus', 'minus', 'multiply', 'divide'];
  const btn = e.target.closest('.cell');
  console.log(btn.id);
  if (btn.id == 'clear') {
    display1.textContent = '';
    display2.textContent = '';
    a = null;
    b = null;
    op = null;
  } else if (btn.id == 'delete') {
    display2.textContent = display2.textContent.slice(0, -1);
  } else if (btn.id == 'equal') {
    if (typeof a === "number" && typeof b === "number") {
      if (eqflag == false) {
        eqflag = true;
        b = +display2.textContent;
        const res = operate(op, a, b);
        b = null;
        a = null;
        opflag = false;
        display2.textContent = res;
        // if (!isFinite(res)) {
        //   display2.textContent = "not defined"
        // }
        display1.textContent = '';
      } else {
        // eqflag = true;
        // const res = operate(op, a, b);
        // a = res;
        // display2.textContent = res;
      }
    }
  } else if (ops.includes(btn.id)) {
    if (opflag == false) {
      b = +display2.textContent;
      if (typeof a === "number" && typeof b === "number" && eqflag == false) {
        const res = operate(op, a, b);
        a = res;
        display2.textContent = res;
      }
      op = btn.id;
      opflag = true;
      eqflag = false;
      a = +display2.textContent;
      display1.textContent = display2.textContent + ' ' + btn.textContent;
    } else {
      op = btn.id;
      opflag = true;
      eqflag = false;
      display1.textContent = display1.textContent.slice(0, -1) + ' ' + btn.textContent;
    }
  } else {
    if (opflag == false && eqflag == false) {
      eqflag = false;
      if (btn.id == '.') {
        if (display2.textContent.includes('.')) return;
      }
      display2.textContent += btn.textContent;
    }
    else {
      opflag = false;
      eqflag = false;
      display2.textContent = btn.textContent;
    }
  }
});
