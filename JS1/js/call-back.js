const filter = (array, callback) => {
    const filteredArray = [];
    for (const element of array){
        const passed = callback(element)
        if (passed) {
            filteredArray.push(element)
        }
    }
    return filteredArray;
}

const callback1 = value => value > 3;
const callback2 = value => value % 2 === 0
const result1 = filter([2, 3, 4, 8], callback1)
const result2 = filter([2, 3, 4, 8], callback2);
console.log(result1)
console.log(result2)



// const fruits = [
//   { name: "apples", quantity: 200, isFresh: true },
//   { name: "grapes", quantity: 150, isFresh: false },
//   { name: "bananas", quantity: 100, isFresh: true },
// ];

// const callback3 = fruitInfo => fruitInfo.quantity >= 120;
// const result3 = filter(fruits, callback3);
// console.log(result3)



// функція вищого порядку бо вона приймає колбек
// const letMeSeeYourName = (username, callback) => {
//     const upperCaseName = username.toUpperCase()
//     callback(upperCaseName)
// }

// // фунції колбеки
// const greetMessage = name => console.log(`Вітаємо вас, ${name}`)
// const sayByeMessage = name => console.log(`До нової зустрічі, ${name}`);

// // викликаємо функцію letMeSeeYourName
// letMeSeeYourName("Liza", greetMessage)
// letMeSeeYourName("Liza", sayByeMessage)

// const a = () => {

// }


// const doMathOperation = function (a, b, callback){
//     const result = callback(a, b);
//     return result;
// }
// const sum =  (x, y) =>  x + y
// const multiply =  (x, y) => x * y


// doMathOperation(2, 5, sum);
// console.log(doMathOperation(2, 5, multiply));

// const doMathOperation = (a, b, callback) => callback(a, b)

// console.log(doMathOperation(2, 5, multiply));
// console.log(doMathOperation(2, 5, sum));
