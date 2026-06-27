const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');

let state = {
  display: '0',
  firstValue: null,
  operator: null,
  waitingForSecond: false
};

function updateDisplay() {
  display.textContent = state.display;
}

function calculate(first, second, operator) {
  const a = parseFloat(first);
  const b = parseFloat(second);
  
  switch (operator) {
    case 'add': return a + b;
    case 'subtract': return a - b;
    case 'multiply': return a * b;
    case 'divide': return b === 0 ? 'Error' : a / b;
    default: return b;
  }
}

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.dataset.value;
    const action = button.dataset.action;
    
    if (value !== undefined && value !== '.') {
      if (state.waitingForSecond) {
        state.display = value;
        state.waitingForSecond = false;
      } else {
        state.display = state.display === '0' ? value : state.display + value;
      }
    }
    
    else if (value === '.') {
      if (state.waitingForSecond) {
        state.display = '0.';
        state.waitingForSecond = false;
      } else if (!state.display.includes('.')) {
        state.display += '.';
      }
    }
    
    else if (action === 'clear') {
      state.display = '0';
      state.firstValue = null;
      state.operator = null;
      state.waitingForSecond = false;
    }
    
    else if (action === 'delete') {
      if (state.waitingForSecond) return;
      state.display = state.display.slice(0, -1);
      if (state.display === '' || state.display === '-') {
        state.display = '0';
      }
    }
    
    else if (['add', 'subtract', 'multiply', 'divide'].includes(action)) {
      if (state.operator && !state.waitingForSecond) {
        const result = calculate(state.firstValue, state.display, state.operator);
        state.display = String(result);
        state.firstValue = String(result);
      } else {
        state.firstValue = state.display;
      }
      
      state.operator = action;
      state.waitingForSecond = true;
    }
    
    else if (action === 'equals') {
      if (state.operator && state.firstValue !== null && !state.waitingForSecond) {
        const result = calculate(state.firstValue, state.display, state.operator);
        state.display = String(result);
        state.firstValue = null;
        state.operator = null;
        state.waitingForSecond = false;
      }
    }
    
    updateDisplay();
  });
});