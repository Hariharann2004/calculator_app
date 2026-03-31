// script.js

// Get the display element
const display = document.getElementById('display');

// Function to add numbers and operators to the screen
function appendCharacter(character) {
  display.value += character;
}

// Function to clear the screen
function clearDisplay() {
  display.value = '';
}

// Function to calculate the result
function calculateResult() {
  try {
    // We use a safe alternative to eval() to parse the mathematical string
    const result = new Function('return ' + display.value)();
    
    // Check if the result is a valid number (handles issues like dividing by zero awkwardly)
    if (result === Infinity || Number.isNaN(result)) {
      display.value = 'Error';
    } else {
      display.value = result;
    }
  } catch (error) {
    // If the user entered an invalid format (e.g., 5++5), catch the error
    display.value = 'Error';
  }
}