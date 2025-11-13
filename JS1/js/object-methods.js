// const user = {
//     name: "Vadym",
//     age: 16,
//     height: 220
// }
// const user2 = Object.create(user)
// console.log(user2.name)
// user2.weight = 40;
// user2.hobby = "football";
// user2.location = "UK";
// console.log(user2)

// // for (const key in user2) {
// //     console.log(key)
// //     console.log(`${key}: ${user2[key]}`)
// // }


// for (const key in user2) {
//     if (user2.hasOwnProperty(key)) {
//         console.log(`${key}: ${user2[key]}`);
//     }
// }



// Object.keys()
// const keys = Object.keys(user2)
// console.log(keys)
// for (const key of keys) {
//     console.log(`${key}: ${user2[key]}`);
// }

// Object.values()
// const values = Object.values(user2)
// console.log(values)

// const salaries = {
//     js: 2000,
//     java: 1500,
//     python: 1700
// }
// let totalSalaries = 0;
// const salariesValues = Object.values(salaries)
// console.log(salariesValues)
// for (const salariesValue of salariesValues) {
//     totalSalaries += salariesValue
// }
// console.log(totalSalaries);


// // Object.entries()
// const wagesInfo = Object.entries(salaries)
// console.log(wagesInfo);
// for (const wage of wagesInfo){
//     // console.log(wage)
//     // console.log(wage[0])

//     const key = wage[0]
//     const value = wage[1]
//     console.log(`${key}: ${value}`)
// }


// const menu = {
//     width: 200,
//     height: 400,
//     title: "Our menu",
//     "background color": "blue"
// }
// const multiplyNumbers = object => {
//     const keys = Object.keys(object)
//     for (const key of keys){
//         const value = object[key]
//         if (typeof value !== "number") {
//             continue;
//         }
//         object[key] *= 4;
//     }
// }
// multiplyNumbers(menu)
// console.log(menu)



// spread - розпорошення об'єктів, розкривання
// const array = [1, 2, 3, 4, 5];
// // const arrayCopy = array.slice();
// // console.log(arrayCopy)
// // console.log(array === arrayCopy);
// const arrayCopy = [...array]
// console.log(arrayCopy)
// console.log(array === arrayCopy);


// const array1 = [0, 1, 2];
// const array2 = [3, 4, 5];
// // const commonArray = array1.concat(array2)
// const commonArray = [...array1, ...array2]
// console.log(commonArray);

// const numbersArray = [25, 64, 49, 38];
// // const max = Math.max(numbersArray)
// // const max = Math.max(numbersArray[0], numbersArray[1], numbersArray[2], numbersArray[3]);
// // const max = Math.max(numbersArray)
// console.log(...numbersArray);
// const max = Math.max(...numbersArray)
// console.log(max)


// spread in object
// const a = {
//     x: 1,
//     y: 2
// }
// const b = {
//     x: 0,
//     z: 3
// }
// const c = {
//     ...b, ...a,
//     d: 10
// };
// {x: 1, z: 3, x: 1, y: 2, d: 10}
// console.log(c);


// const defaultSettings = {
//     font_family: "Roboto",
//     font_size: 16,
//     color: "black",
//     background_color: "white"
// }
// const userSettings = {
//     font_family: "Arial",
//     font_size: 14,
//     name: "John"
// }
// const finalSettings = {
//     ...defaultSettings,
//     ...userSettings
// }
// console.log(finalSettings);




// const users = [
//   { name: "Anna", age: 25 },
//   { name: "Oleh", age: 30 },
//   { name: "Iryna", age: 22 },
// ];
// for (const user of users) {
//     console.log(`${user.name} is ${user.age} years old`)
// }


