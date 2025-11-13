// const string = "html,css,js,react";
// console.log(string)


// метод split()
// string.split(delimiter)

// const array1 = string.split(",");
// const array2 = string.split(" ");
// console.log(array1)
// console.log(array2)

// const array3 = string.split(",", 2)
// console.log(array3)

// const greetMessage = "Вітаємо вас на курсі JS";
// const greetMessageArray = greetMessage.split(" ", 2);
// console.log(greetMessageArray);


// метод join()
// array.join()

// const newGreetMessageArray = greetMessageArray.join();
// console.log(newGreetMessageArray)


// метод reverse

// const array4 = [1, 2, 4, 6, "apple", 10];
// console.log(array4);
// const reversedArray4 = array4.reverse()
// console.log(reversedArray4)


// метод indexOf
// array.indexOf(item, from)

// let array = ["HTML", "CSS", "JavaScript"];
// console.log(array.indexOf("HTML"))
// console.log(array.indexOf("JavaScript"))
// console.log(array.indexOf("React"))
// console.log(array.indexOf("JavaScript", 1));


// метод includes()
// array.includes(item, from)

// console.log(array.includes("Python"))
// console.log(array.includes("CSS"))
// console.log(array.includes("CSS", 1))

// let array = ["HTML", "CSS", "JavaScript"];


// метод push() - додає новий елемент в кінець масиву

// array.push("React", "Python");
// console.log(array);


// // метод pop - видаляє останній елемент масиву

// // array.pop("Python");
// // console.log(array)


// // метод unshift - додає елемент на початок масиву

// array.unshift("Java");
// console.log(array)


// // метод shift - видаляє елемент з початку масиву
// array.shift("Java")
// console.log(array)



// const animals = ["Cat", "Dog", "Hamster", "Lion", "Chicken", "Snake"];
// const indexes = [];
// for (let i = 0; i < animals.length; i++) {
//     console.log(animals[i])
//     if (animals.includes("Hamster")) {
//         indexes.push(i)
//     }
//     console.log(indexes)
// }


// const animals = ["Cat", "Dog", "Hamster", "Lion", "Chicken", "Snake"];

// // метод splice

// // видалення елементу

// animals.splice(1, 2);
// console.log(animals)
// const removedAnimals = animals.splice(1, 2);
// console.log(removedAnimals)

// заміна елементу
// animals.splice(0, 2, "Monkey", "Elephant")
// console.log(animals)

// animals.splice(2, 0, "Chipmunk");
// console.log(animals)


// видалення з кінця масиву
// animals.splice(-1, 1)
// console.log(animals)


// const animals1 = ["Cat", "Dog", "Hamster"];
// const animals2 = ["Lion", "Chicken", "Snake"];
// const animals3 = ["Rabbit", "Monkey"]


// метод slice
// array.slice([start], [end]);
// const partOfAnimals = animals.slice(0, 3)
// console.log(partOfAnimals)


// const copyOfAnimals = animals.slice(-3, -1)
// console.log(copyOfAnimals);


// const animals2 = animals.slice()
// console.log(animals2 === animals)



// метод concat - поєднує масиви
// const newAnimals = animals1.concat(animals2, animals3)
// console.log(newAnimals)