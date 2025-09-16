const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');
let current = '0';
let operator = null;
let previous = null;

function updateDisplay() {
    display.textContent = current;
}

buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        const value = btn.textContent;

        if (btn.classList.contains('num')) {
            if (current === '0' || operator === '=') {
                current = value;
                if (operator === '=') operator = null;
            } else {
                current += value;
            }
        }
        else if (value === '.') {
            if (!current.includes('.')) current += '.';
        }
        else if (btn.classList.contains('op')) {
            if (value === '=') {
                if (operator && previous !== null) {
                    current = eval(`${previous} ${operator} ${current}`).toString();
                    operator = '=';
                    previous = null;
                }
            } else {
                if (operator && previous !== null && operator !== '=') {
                    current = eval(`${previous} ${operator} ${current}`).toString();
                }
                previous = current;
                current = '0';
                operator = (value === '÷') ? '/' : (value === '×') ? '*' : value;
            }
        }
        else if (btn.classList.contains('func')) {
            if (value === 'AC') {
                current = '0'; previous = null; operator = null;
            } else if (value === '+/-') {
                current = (parseFloat(current) * -1).toString();
            } else if (value === '%') {
                current = (parseFloat(current) / 100).toString();
            }
        }
        updateDisplay();
    });
});
updateDisplay();