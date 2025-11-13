// for (ініціалізація; умова роботи циклу; пост-вираз - лічильник ) {
//     тіло циклу
// }
// for (let i = 0; i < 10; i += 1) {
//     console.log(i)
// }
// console.log("Вираз після циклу!!!");



// const students = 20;
// const min = 3000;
// const max = 10000;
// let totalSum = 0;

// for (let i = 1; i <= students; i += 1) {
//     // console.log(i);
//     const premia = Math.round(Math.random() * (max - min) + min);
//     console.log(`${i}: ${premia}`);
//     totalSum = totalSum + premia
//     // console.log(totalSum)
// }
// console.log(totalSum)

for (let i = 1; i < 10; i += 2) {
    if (i === 5) {
        // break;
        continue
    }
    console.log(i)
}