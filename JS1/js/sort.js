// const numbers = [5, 3, 1, 2, 4]
// numbers.sort();
// console.log(numbers);

// // const letters = ["A", "a", "c", "z", "X"]
// // letters.sort()
// // console.log(letters);
// // // const lettersCopy = letters.slice()
// // const lettersCopy = [...letters]
// // console.log(lettersCopy);


// numbers.sort((currentElement, nextElement) => {
//     return nextElement - currentElement
// })

// // const sortedNumbers = [...numbers].sort((a, b) => a - b) сортується по зростанню
// // const sortedNumbers = [...numbers].sort((a, b) => b - a) сортується по спаданню
// console.log(sortedNumbers);



const items = [
    {
        brand: "Samsung",
        price: 1500
    },
    {
        brand: "LG",
        price: 1250
    },
    {
        brand: "Siemence",
        price: 2000
    },
    {
        brand: "Bosch",
        price: 1750
    }
]
// const sortedByPrice = [...items].sort((a, b) => b.price - a.price);
const sortedByPrice = [...items].sort((a, b) => a.brand.localeCompare(b.brand))
console.log(sortedByPrice);
