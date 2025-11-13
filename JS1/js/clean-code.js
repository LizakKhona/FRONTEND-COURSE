const numbers = [1, 3, 5, 7, 9]
console.log(numbers);

// const dirtyMultiply = (array, value) => {
//     for (let i = 0; i < array.length; i++){
//         array[i] = array[i] * value
//     }
//     return array
// }
// console.log(dirtyMultiply(numbers, 2));
// console.log(numbers);



const cleanMultiply = (array, value) => {
    const arrayCopy = [];
    for (let i = 0; i < array.length; i++){
        arrayCopy.push(array[i] * value)
    }
    return arrayCopy
}
console.log(cleanMultiply(numbers, 2));
console.log(numbers);
