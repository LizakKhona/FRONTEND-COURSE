// const numbers = [1, 2, 3, 4, 6, 7, 9];

// // const total = numbers.reduce((acc, number) => {
// //     const result = acc + number;
// //     return result
// // }, 0)

// const total = numbers.reduce((acc, number) => acc + number, 0)
// console.log(total);


// const salaries = {
//     artem: 0,
//     nastya: 4000,
//     vanya: 2000,
//     liza: 8000,
//     vlad: 6000,
//     alina: 1000,
//     nazar: 3000
// };
// const totalSalary = Object.values(salaries).reduce((acc, salary) => acc + salary, 0);

// console.log(totalSalary);



// function sumAllNumbers(...numbers) {
//     let total = 0
//     for (const number of numbers){
//         total += number
//     }
//     return total
// }
// console.log(sumAllNumbers(12, 4, 110, 15));

// const sumNumbers = (...numbers) => numbers.reduce((acc, number) => acc + number, 0)
// console.log(sumNumbers(110, 92, 14));


const hoursWorkedPerWeek = [
    {
        day: "Monday",
        count: 9
    },
    {
        day: "Tuesday",
        count: 7
    },
    {
        day: "Wednesday",
        count: 8
    },
    {
        day: "Thursday",
        count: 3
    },
    {
        day: "Friday",
        count: 6
    },

]

const hoursQuantity = hoursWorkedPerWeek.reduce((acc, hoursWorkedPerDay) => {    
    return acc + hoursWorkedPerDay.count
}, 0)
console.log(hoursQuantity);
