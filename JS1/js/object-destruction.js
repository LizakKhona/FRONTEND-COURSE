// // object destruction

// // const hotel = {
// //     "hotel name": "Romada",
// //     stars: 5,
// //     capacity: 30,
// //     city: "Lviv"
// // }
// // const hotelName = hotel["hotel name"]
// // const hotelStars = hotel["stars"]
// // const hotelCapacity = hotel.capacity;
// // console.log(hotelStars)

// // const { capacity, city = "Kyiv", "hotel name": hotelName} = hotel
// // console.log(hotelName);
// // console.log(capacity);
// // console.log(city);

// const newHotel = {
//   "hotel name": "Romada",
//   stars: 5,
//   capacity: 30,
//   city: "Lviv",
//   rooms: {
//     size: {
//       small: 10,
//       medium: 10,
//       large: 10,
//     },
//   },
// };
// const { small, medium, large } = newHotel.rooms.size
// console.log(small, medium, large);


// const profile = {
//     name: "Igor",
//     tag: "rudi",
//     location: "Copenhagen, Denmark",
//     stats: {
//         followers: 5000,
//         views: 7000,
//         likes: 2000,
//         comments: 500
//     }
// }
// const { name, tag, location, ...others } = profile
// console.log(name);
// console.log(tag);
// console.log(location);
// console.log(others);


// const array = [4, 6, 2, 7];
// console.log(array);
// console.log(...array);
// const minNumber = Math.min(...array)
// console.log(minNumber);




// // array destruction
// const rgb = [150, 220, 50];
// const [red, green, blue] = rgb
// console.log(red, green, blue);


// const user = {
//   name: "Vlad",
//   age: 15,
//   hobby: "gaming"
// }
// const props = Object.entries(user)
// console.log(props);
// for (const prop of props) {
//   const key = prop[0];
//   const value = prop[1]
//   console.log(`${key}: ${value}`);
  
// }
// for (const prop of props) {
//   const [key, value] = prop
//   console.log(`${key}: ${value}`);
// }


// for (const [key, value] of props) {
//   console.log(`${key}: ${value}`);
// }

// const message = "word1 word2";
// const [one, two] = message.split(" ")
// console.log(one, two);



// const numbers = [13, 24, 5, 110]
// const [number1, number2, , number3] = numbers;
// console.log(number1, number2, number3);


// const car = {
//   brand: "BMW",
//   model: "m5",
//   year: 2015,
//   features: ["cruise control", "navigation", "rear camera"],
//   safety: {
//     airbags: true,
//     "antilock brakes": true,
//     "stability control": true
//   }
// }
// const { brand, model, year, features, safety } = car;
// const { airbags, "antilock brakes": antilockBrakes, "stability control": stabilityControl } = car.safety;
// console.log(brand, model, year, features, safety);
// console.log(airbags, antilockBrakes, stabilityControl);

// const movie = {
//   title: "The Shawshank Redemption",
//   director: {
//     name: "Frank Darabont",
//     nationality: "American"
//   },
//   actors: ["Tim Robins", "Morgan Freeman"],
//   releaseYear: 1994,
//   ratings: {
//       imbd: 9.3,
//     roten_tomatoes: 90
//   }
// };
// const { title, director: { name: directorName, nationality }, actors, releaseYear, ratings: { imbd, roten_tomatoes } } = movie
// console.log(title);
// console.log(directorName);
// console.log(nationality);
// console.log(actors);
// console.log(releaseYear);
// console.log(imbd);
// console.log(roten_tomatoes);



// const books = {
//   count: 3,
//   list: [
//     {
//       title: "Macbeth",
//       author: "Shakespeare",
//       year: 1606
//     },
//     {
//       title: "The Christmas Carol",
//       author: "Charles Dickins",
//       year: 1843
//     },
//     {
//       title: "An inspector calls",
//       author: "J. B. Priestley",
//       year: 1912
//     }
//   ]
// }
// const { count, list } = books;
// const [book1, book2, book3] = books.list
// // console.log(book1);
// // console.log(book2);
// // console.log(book3);
// const { title1, author1: authorName1, year1 } = book1
// console.log(title = title1, authorName1, year1);
// const {title = title2, author2: authorName2, year2 } = book2;
// const { title3, author3: authorName3, year3 } = book3;
// console.log(title = title2, authorName2, year2);
