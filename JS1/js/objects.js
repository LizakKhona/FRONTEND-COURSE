// // // let pillow = new Object();
// // let pillow = {
// //     width: 500,
// //     height: 300,
// //     color: "white",
// //     weight: 700,
// //     "country of origin": "Uk",
// // }
// // console.log(pillow);


// // // Звернення до властивостей (keys)
// // const pillowColor = pillow.color;
// // console.log(pillowColor)
// // console.log(pillow.weight)
// // console.log(pillow.color)
// // console.log(pillow["country of origin"]);
// // console.log(pillow["weight"])


// // // перевизначення властивостей
// // pillow["country of origin"] = "China";
// // console.log(pillow["country of origin"]);

// // console.log(pillow.shape)


// // // додавання нових властивостей
// // pillow.shape = "rectangular";
// // console.log(pillow.shape)
// // console.log(pillow);

// // // виделання властивостей
// // delete pillow.height
// // console.log(pillow.height);
// // console.log(pillow);


// // const name = "Artem";
// // const lastName = "Hresko"
// // const man = {
// //     age: 16,
// //     height: 180,
// //     name,
// //     lastName
// // }
// // console.log(man)


// // const inputName = "email";
// // const inputEmail = "a@gmail.com";
// // const inputUsername = function () {
// //     return "username"
// // }

// // const emailUserData = {
// //     [inputName]: inputEmail,
// //     [inputUsername()]: "Artem Hresko"
// // }
// // console.log(emailUserData)



// // let buildingInfo = {
// //     width: 30,
// //     height: 50,
// //     color: "green",
// //     area: 1500
// // }
// // buildingInfo.location = {
// //     country: "Poland",
// //     city: "Koszalin",
// //     region: "Zachodniopomorskie",
// //     street: "Soborna",
// //     houseNumber: 3,
// // }
// // console.log(buildingInfo)
// // console.log(buildingInfo.location.country);



// // // const building = buildingInfo;
// // // console.log(building);
// // // building.stories = 25;
// // // console.log(building);
// // // console.log(buildingInfo);


// // const building = Object.assign({}, buildingInfo)
// // console.log(building);
// // // const building2 = Object.assign(building, )
// // // console.log(building2)
// // building.stories = 25;
// // console.log(buildingInfo)
// // console.log(building);


// // let buildingInfo = {
// //   width: 30,
// //   height: 50,
// //   color: "green",
// //   area: 1500,
// // };
// // console.log(buildingInfo?.location?.square);

// // if (buildingInfo.location.country) {
// //     console.log("Назва міста", buildingInfo.location.country);
// // }

// // if ("country" in buildingInfo.location) {
// //     console.log("Назва міста", buildingInfo.location.country);
// // }



//  let buildingInfo = {
//   width: 30,
//   height: 50,
//   color: "green",
//      area: 1500,
//      stories: 25,
//      "project name": "ZBM",
 
//  location:  {
//     country: "Poland",
//     city: "Koszalin",
//     region: "Zachodniopomorskie",
//     street: "Soborna",
//     houseNumber: 3,
// },
 

// //     sizeInfo: function () {
// //       console.log(`Розмір будинку: ширина - ${buildingInfo.width}, висота - ${buildingInfo.height}`)
// //   }
//     sizeInfo() {
//       console.log(`Розмір будинку: ширина - ${this.width}, висота - ${this.height}`)
//      },
//     quantityStories() {
//         console.log(`Кількість поверхів ${this.stories}`)
//      },
//     changeProjectName(newProjectName) {
//         this["project name"] = newProjectName;
//      },
//     updateColor(newColor) {
//         this.color = newColor
//      },
//      getBuildingLocation() {
//         console.log(this.location.country);
//     }
// };

// buildingInfo.sizeInfo()
// buildingInfo.quantityStories()


// const building = Object.assign({}, buildingInfo)
// console.log(building)
// building.width = 100
// building.height = 20
// building.changeProjectName("Okay")
// building.sizeInfo()
// building.updateColor("Blue")
// console.log(building.color)
// building.getBuildingLocation()
// console.log(building)
// console.log(building)

const username = {
    name: "Vlad",
    getUsername() {
        console.log(this.name)
    }
}
username.getUsername()


const newUsername = Object.assign({}, username)
console.log(newUsername)
newUsername.name = "Nastya"
console.log(newUsername);
newUsername.getUsername()

const newUsername2 = Object.assign({}, newUsername);
newUsername2.name = "Nazar"
newUsername2.getUsername()