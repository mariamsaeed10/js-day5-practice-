# js-day5-practice-
# JavaScript Practice Project

## Description
This project contains a collection of JavaScript snippets and small programs to practice core JavaScript concepts such as functions, objects, arrays, control flow, error handling, and date manipulation.

---

## Features

- Basic arithmetic functions
- User interaction with `prompt`, `confirm`, and `alert`
- Functions (normal, arrow, closures)
- Object creation and manipulation
- Array methods and operations
- Date validation and formatting
- Password validation loop
- String manipulation (e.g., vowel count, uppercase first letter)
- Control structures and error handling

---

## Usage

1. Copy the code snippets into `.js` files.
2. Run them in your browser console or Node.js.
3. Follow on-screen prompts for interactive parts.

---

## Example

```js
// Sum two numbers and print the result
function fun(num1, num2) {
  console.log(num1 + num2);
}
fun(10, 20);

// Simple calculator example
var w = parseInt(prompt("Enter 1st number"));
var u = prompt("Enter operation (+, -, *, /)");
var y = parseInt(prompt("Enter 2nd number"));

if (u == '+') console.log("Sum = " + (w + y));
else if (u == '-') console.log("Subtraction = " + (w - y));
else if (u == '*') console.log("Multiplication = " + (w * y));
else if (u == '/') console.log("Division = " + (w / y));
else console.log("Invalid operation");
