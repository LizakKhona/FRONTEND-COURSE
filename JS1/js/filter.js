const numbers = [2, 5, 6, 10, 17, 29, -4, -6, -18];
// const negativeNumbers = []
// numbers.forEach(number => {
//     if (number < 0) {
//         negativeNumbers.push(number)
//     }
// })

// const negativeNumbers = numbers.filter(number => number < 0)

const positiveNumbers = numbers.filter(number => number > 0)
console.log(positiveNumbers);


const evenNumbers = numbers.filter(number => number % 2 === 0)
console.log(evenNumbers);

// const oddNumbers = numbers.filter(number => number % 2 !== 0)
// console.log(oddNumbers);

const oddNumbers = numbers.filter((number) => number === 100);
console.log(oddNumbers);
