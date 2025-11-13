// switch (умова) {
//     case "значення 1":
//         інструкція для виконання 1
//         break;
//     case "значення 2":
//         інструкція для виконання 2
//         break;
//     case "значення 3":
//         інструкція для виконання 3
//         break;
//     case "значення 4":
//         інструкція для виконання 4
//         break;
//     case "значення 5":
//         інструкція для виконання 5
//         break;
//     case "значення 6":
//         інструкція для виконання 6
//         break;
//     default:
//         інструкція яка виконується у разі коли ні одне значення не відповідає умові
// }



// * 1 - 20$, 2 - 30$, 3 - 50$, 4 - 70$, 5 - 120$

// let stars = Number(prompt("Кількість зірок готелю"));
// // let stars = 1;
// let price;
// if (stars === 1) {
//     price = 20;
//     alert(`ціна до оплати ${price}`);
// } else if (stars === 2) {
//     price = 30;
//     alert(`ціна до оплати ${price}`);
// } else if (stars === 3) {
//     price = 50;
//     alert(`ціна до оплати ${price}`);
// } else if (stars === 4) {
//     price = 70;
//     alert(`ціна до оплати ${price}`);
// } else if (stars === 5) {
//     price = 120;
//     alert(`ціна до оплати ${price}`)
// } else {
//     alert("Введіть правильну кількість зірок")
// }


// switch(stars) {
//     case 1:
//         price = 20
//         alert(`ціна до оплати ${price}$`);
//         break;
//     case 2:
//         price = 30
//         alert(`ціна до оплати ${price}$`);
//         break;
//     case 3:
//         price = 50
//         alert(`ціна до оплати ${price}$`);
//         break;
//     case 4:
//         price = 70
//         alert(`ціна до оплати ${price}$`);
//         break;
//     case 5:
//         price = 120
//         alert(`ціна до оплати ${price}$`);
//         break;
//     default:
//         alert("Введіть правильну кількість зірок");
// }

// 1-2 20$ 3-4 40$ 5 100$

// if (stars === 1 || stars === 2) {
//   price = 20;
//   alert(`ціна до оплати ${price}$`);
// } else if (stars === 3 || stars === 4) {
//   price = 40;
//   alert(`ціна до оплати ${price}$`);
// } else if (stars === 5) {
//   price = 120;
//   alert(`ціна до оплати ${price}$`);
// } else {
//     alert("Введіть правильну кількість зірок від 1 до 5!");
// }

// switch (stars) {
//     case 1:
//     case 2:
//         price = 20
//         alert(`ціна до оплати ${price}$`);
//         break;
//     case 3:
//     case 4:
//         price = 40
//         alert(`ціна до оплати ${price}$`);
//         break;
//     case 5:
//         price = 100
//         alert(`ціна до оплати ${price}$`);
//         break;
//     default:
//         alert("Введіть правильну кількість зірок від 1 до 5!");
// }



let result; 
const operator = prompt("Введіть оператор(+, -, /, *, <, >");
const numb1 = Number(prompt("Введіть перше число"));
const numb2 = Number(prompt("Введіть друге число"));
console.log(typeof numb1);
switch (operator) {
  case "+":
        result = numb1 + numb2;
        console.log(`${result}`);
    alert(`${result}`);
    break;
  case "-":
        result = numb1 - numb2;
        console.log(result);
    alert(`${result}`);
    break;
  case "/":
        result = numb1 / numb2;
        console.log(result);
    // alert(`${result}`);
    break;
  case "*":
        result = numb1 * numb2;
        console.log(result);
    // alert(`${result}`);
    break;
  case "<":
        result = numb1 < numb2;
         console.log(result)
    // alert(`${result} ? "перше число менше другого" : "Перше число більше другого"`);
    break;
    case ">":
        result = numb1 > numb2;
        console.log(result);
        // alert(`${result}` ? "перше число більше другого" : "Перше число менше другого");
        break;
    default:
        alert("Шановний будьте уважніше, введіть правильний оператор")
}