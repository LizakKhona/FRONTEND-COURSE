console.log(typeof "string");
console.log(typeof 'string');

const firstWord = "I"
const secondWord = "love";
const thirdWord = "JavaScript";
const fullPhrase = firstWord + " " + secondWord + " " + thirdWord;
console.log(fullPhrase);

// const brokenString = "I'm a broken string";
const brokenString = 'I\'m a broken string';
console.log(brokenString);

const firstName = prompt("Напишить своє ім'я:");
const lastName = prompt("Напишить своє прізвище:");
const hotelName = prompt("Напишить свой готель:");
const vacationDuration = prompt("Напишить свій час перебування:");
// const welcomeMessage = "Шановний " + firstName + " " + lastName + "!" + " Для Вас зарезервовано номер в готелі " + hotelName + " " + "на " + vacationDuration + "днів." + " Гарного відпочинку!";
// console.log(welcomeMessage)
const welcomeMessage = `Шановний ${firstName} ${lastName}! Для Вас зарезервовано номер в готелі ${hotelName} на ${vacationDuration} днів. Гарного відпочинку!`;
console.log(welcomeMessage)