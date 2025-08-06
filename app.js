
// building calculator using event delegation 
// applied event delegation on parent element (calculator) to listen all child elements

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
        // console.log(currentInput);
       try {
        currentInput = eval(currentInput).toString();
      } catch {
        currentInput = 'Error';
      }
    }
    updateDisplay();

});

function updateDisplay () {
    display.textContent = currentInput;
}

//2:
//  building calculator using forEach method to listen all button elements
// used basic function without event parameter.

// let currentInput = '';


// const display = document.querySelector('.display');
// const buttons = document.querySelectorAll('.button')

// buttons.forEach(function (button) {
//   button.addEventListener('click', function () {
//     const value = this.innerText;

//     if (this.className === 'button number') {
//       currentInput = currentInput + value;
//     } else if (this.className === 'button operator') {
//       if (value === 'C') {
//         currentInput = '';
//       } else {
//         currentInput = currentInput + ` ${value} `;
//       }
//     } else if (this.className === 'button equals') {
//       try {
//         currentInput = eval(currentInput).toString();
//       } catch {
//         currentInput = 'Error';
//       }
//     }

//     updateDisplay();
//   });
// });

// function updateDisplay() {
//   display.textContent = currentInput;
// }

//3: 
// //  building calculator using forEach method to listen all button elements
// used arraow function with event parameter

// let currentInput = '';


// const display = document.querySelector('.display');
// const buttons = document.querySelectorAll('.button')

// buttons.forEach(function (button) {
//   button.addEventListener('click',  (event) => {
//     const value = event.target.innerText;

//     if (event.target.className === 'button number') {
//       currentInput += value;
//     } else if (event.target.className === 'button operator') {
//       if (value === 'C') {
//         currentInput = '';
//       } else {
//         currentInput += ` ${value} `;
//       }
//     } else if (event.target.className === 'button equals') {
//       try {
//         currentInput = eval(currentInput).toString();
//       } catch {
//         currentInput = 'Error';
//       }
//     }

//     updateDisplay();
//   });
// });

// function updateDisplay() {
//   display.textContent = currentInput;
// }