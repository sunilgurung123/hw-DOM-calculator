


let currentInput = '';

const calculator = document.querySelector('#calculator');
const display = document.querySelector('.display');

calculator.addEventListener('click', function (event){
    const value = event.target.innerText;
    // console.log(value);

    if (event.target.className === "button number") {
        currentInput = currentInput + value;
    } else if (event.target.className === "button operator") {
        if (value === 'C') {
            currentInput = '';
           
        } else {
            currentInput = currentInput + ` ${value}` ;
        }
    } else if (event.target.className === "button equals") {
        currentInput = eval(currentInput).toString();
    } else {
        currentInput = 'error'
    }

    updateDisplay();

});

function updateDisplay () {
    display.textContent = currentInput;
}