const numbers = [2, 5, 6, 10, 17, 29, -4, -6, -18];
const number = numbers.find(numb => numb % 5 === 0)
console.log(number);

// const numberIndex = numbers.findIndex((numb) => numb % 5 === 0);
// console.log(numberIndex);

const numberIndex = numbers.findIndex((numb) => numb === 100);
console.log(numberIndex);
