// 1
const airTemp = 24;
let bookTitle; // const викличе помилку
const rectangleLength = 3;
const rectangleWidth = 4;
const rectangleArea = rectangleLength * rectangleWidth;
const isTriangle = false;
const element = null;

// 2
const a = 6;
const b = 7;
console.log(a * b);

const x = 6;
const y = 7;
console.log(x / y);

const num1 = 15;
const num2 = 10;
console.log(num1 + num2);

const number = 11;
const boolean = true;
const string = "java script";
const numberString = "100";

console.log(number, boolean, string, numberString);

let num = 1;
num += 11;
num -= 11;
num *= 11;
num /= 11;
num++;
num--;

console.log(num);

// 3
const Num = prompt("Введіть число: ");
alert(Num ** 2);

const Num1 = Number(prompt("Введіть перше число:"));
const Num2 = Number(prompt("Введіть друге число:"));
const result = (Num1 + Num2) / 2;
alert(result);

const minutes = prompt("Введіть кількість хвилин: ");
const seconds = minutes * 60;
alert(seconds + " секунд");

const greeting = "Hello,";
let username = prompt("Як вас звати?: ");
alert(greeting + " " + username + "!");