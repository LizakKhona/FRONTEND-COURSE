const name = "Joe"
const country = "USA";
const age = 23;
const job = "farmer";
console.log("Ім'я:", name);
// console.log("Country:", country);
const price = 150;
console.log(price);
const surname = "Kravets";


const fullname = name + " " + surname;
console.log(fullname);

const numb1 = "20";
const numb2 = 30;
console.log(typeof numb1);

let result = numb1 + numb2;
console.log(typeof result);

const isOpened = true;
console.log(typeof isOpened);


let language = "Ukr";
language = "Eng";
console.log(language);


// Константа
const API_KEY = "938+$^&*£39$";



const warningMessage = "Для доступа на наш сайт потрібна попередня реєстрація";
// window.alert(warningMessage);
alert(warningMessage);
console.log("Country:", country);


const message = "Ви підтверджуєте ваше замовлення?";
const isConfirmedOrder = window.confirm(message);
// window.confirm(message);
// confirm(message);
console.log(isConfirmedOrder);


const newMessage = "Введіть число";
prompt(newMessage);
console.log(prompt(newMessage));
console.log(typeof prompt(newMessage));


// string, number, boolean, bigint, symbol, null, undefined