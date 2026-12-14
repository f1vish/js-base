const userNumber = Number(prompt("Введіть число: "));
alert(userNumber ** 2);

const firstNum = Number(prompt("Введіть перше число: "));
const secondNum = Number(prompt("Введіть друге число: "));
const average = (firstNum + secondNum) / 2;
alert(average);

const minutes = Number(prompt("Введіть кількість хвилин: "));
const seconds = minutes * 60;
alert(seconds + " секунд");

const greeting = "Hello,";
// сначало объявил переменную потом присвоил ей значение
let userName;
userName = prompt("Як вас звати?: ");
alert(greeting + " " + userName + "!");
