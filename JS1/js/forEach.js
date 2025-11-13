// const names = ["Vlad", "Artem", "Nazar"]
// // for (let i = 0; i < names.length; i++) {
// //     console.log(`${i + 1}: ${names[i]}`);
    
// // }
// function logElements(item, index) {
//     console.log(`${index + 1}: ${item}`);
// }
// names.forEach(logElements)


const numbers = [1, 2, 3, 4, 5];
const max = 4;
for (const number of numbers) {
    if (number <= max) {
        console.log(number);
        
    }
}


numbers.forEach(number => {
    if (number <= max) {
      console.log(number);
    }
})