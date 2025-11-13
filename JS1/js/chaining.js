const numbers = [9, 4, 6, 8, 2, 1]
const greaterThanTwo = numbers.filter(number => number > 2)
console.log(greaterThanTwo);
const mulltiplyByThree = greaterThanTwo.map(num => num * 3)
console.log(mulltiplyByThree);
// const sortedNumbers = mulltiplyByThree.sort((a, b) => a - b)
// console.log(sortedNumbers);


//chaining
const sortedNumbers = numbers
  .filter((number) => number > 2)
  .map((num) => num * 3)
  .sort((a, b) => a - b);
console.log(sortedNumbers);