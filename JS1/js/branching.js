// оператор if()

// if(умова){код який буде виконаний якщо значення умови буде true}
const balance = prompt("Enter your balance");
const purchase = prompt("enter a price of a purchase");
// console.log(purchase >= balance);
// if (purchase <= balance) {
//     console.log("you have enough money to comlete the purchase");
// }

// if else

// if(умова){
    // код який буде виконаний якщо значення умови буде true
// } else {
    // код який буде виконаний якщо значення умови буде false
// }




// if (purchase <= balance) {
//     console.log("you have enough money to comlete the purchase");
// } else {
//     console.log("Sorry you don't have enough money to complete the purchase");
// }
purchase <= balance
  ? console.log("you have enough money to comlete the purchase")
  : console.log("Sorry you don't have enough money to complete the purchase");




// else if

// if (condition 1) {
//      код який буде виконаний якщо значення умови 1 буде true
// } else if (condition 2) {
//      код який буде виконаний якщо значення умови 2 буде true
// } else if (condition 3) {
//      код який буде виконаний якщо значення умови 3 буде true
// } else if (condition 4) {
//      код який буде виконаний якщо значення умови 4 буде true
// } else if (condition 5) {
//      код який буде виконаний якщо значення умови 5 буде true
// } else {
//      код який буде виконаний якщо всі попередні умови будуть false
// }


// let totalSpent = 2500;
// let payment = prompt("Введіть суму покупки:");
// let discountedPrice = 1;
// if (totalSpent >= 100 && totalSpent < 1000) {
//     discountedPrice = 0.98
//     alert("Ви наш бронзовий партнер. Ваша знижка 2%")
//     payment = payment * discountedPrice
// } else if (totalSpent >= 1000 && totalSpent < 3000) {
//     discountedPrice = 0.95
//     alert("Ви наш серебрений партнер. Ви отримуєте знижку 5%")
// } else if (totalSpent >= 3000 && totalSpent < 10000) {
//     discountedPrice = 0.92
//     alert("Ви наш золотий! отримуєте 8% знижки")
// } else if (totalSpent >= 10000) {
//     discountedPrice = 0.9
//     alert("Ви наш бриліантовий! Отримуєте 10% знижки")
// } else {
//     alert("Працюйте краще і отримаєте більше! На сьогодні знижок немає...")
// }

// // payment = payment - payment * discount;
// // payment -= payment * discount;
// payment = payment * discountedPrice;
// alert(`Оформлено замовлення на ${payment} із знижкою - `);


// тернарний оператор
// умова ? значення якщо умова = true: значення якщо умова = false
