/*-------------------------------- Constants --------------------------------*/
// (none needed)

/*-------------------------------- Variables --------------------------------*/
let currentInput = '0';
let prevValue = null;
let operator = null;
let overwrite = true;

/*------------------------ Cached Element References ------------------------*/
const calculator = document.querySelector('#calculator');
const display = document.querySelector('.display');

/*----------------------------- Event Listeners -----------------------------*/
calculator.addEventListener('click', handleClick);

/*-------------------------------- Functions --------------------------------*/
function updateDisplay() {
  display.textContent = currentInput;
}

function compute(a, b, op) {
  if (op === '+') return a + b;
  if (op === '-') return a - b;
  if (op === '*') return a * b;
  if (op === '/') return b === 0 ? 'Err' : a / b;
  return b;
}

function handleClick(event) {
  const btn = event.target;
  if (!btn.classList.contains('button')) return;
  const value = btn.innerText;

  // Numbers
  if (btn.classList.contains('number')) {
    if (overwrite || currentInput === '0') {
      currentInput = value;
      overwrite = false;
    } else {
      currentInput += value;
    }
    updateDisplay();
    return;
  }

  // Clear
  if (value === 'C') {
    currentInput = '0';
    prevValue = null;
    operator = null;
    overwrite = true;
    updateDisplay();
    return;
  }

  // Operators (+ - * /)
  if (btn.classList.contains('operator') && value !== 'C') {
    if (operator !== null && prevValue !== null && !overwrite) {
      const result = compute(Number(prevValue), Number(currentInput), operator);
      currentInput = String(result);
      updateDisplay();
      prevValue = result;
    } else {
      prevValue = Number(currentInput);
    }
    operator = value;
    overwrite = true;
    return;
  }

  // Equals
  if (btn.classList.contains('equals')) {
    if (operator !== null && prevValue !== null) {
      const result = compute(Number(prevValue), Number(currentInput), operator);
      currentInput = String(result);
      updateDisplay();
      operator = null;
      prevValue = null;
      overwrite = true;
    }
  }
}

updateDisplay();