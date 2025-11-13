// // створення елементів
// const titleElem = document.createElement("h1")
// titleElem.textContent = "це заголовок"
// titleElem.classList.add("title")
// console.log(titleElem);
// // document.body.appendChild(titleElem)


// // створення зображення
// const imageElem = document.createElement("img")
// imageElem.src = "https://images.pexels.com/photos/32878855/pexels-photo-32878855.jpeg";
// imageElem.alt = "mountain"
// imageElem.width = 300
// console.log(imageElem);
// // document.body.appendChild(imageElem)


// const heroElem = document.querySelector(".hero")
// console.log(heroElem);
// // // heroElem.appendChild(titleElem);
// // // heroElem.appendChild(imageElem)
// // heroElem.append(imageElem, titleElem)


// const navElem = document.createElement("li")
// // document.classList.add("item")
// const linkElem = document.createElement("a")
// linkElem.href = "#"
// linkElem.textContent = "Партнери"
// navElem.appendChild(linkElem)
// const navListElem = document.querySelector(".nav")
// navListElem.appendChild(navElem)
// // navListElem



// const colorPickerOptions = [
//   { label: "red", color: "#F44336" },
//   { label: "green", color: "#4CAF50" },
//   { label: "blue", color: "#2196F3" },
//   { label: "grey", color: "#607D8B" },
//   { label: "pink", color: "#E91E63" },
//   { label: "indigo", color: "#3F51B5" },
// ];

// const colorPickerContainerElement = document.querySelector(".js-color-picker")
// const elements = colorPickerOptions.map(option => {
//     const buttonElement = document.createElement("button")
//     buttonElement.type = "button"
//     buttonElement.classList.add("color-picker-option")
//     buttonElement.textContent = option.label
//     buttonElement.style.backgroundColor = option.color
//     return buttonElement
// })
// console.log(elements);

// const makeColorPickerOptions = options => {
//     return options.map(option => {
//         const buttonElement = document.createElement("button")
//         buttonElement.type = "button"
//         buttonElement.classList.add("color-picker-option")
//         buttonElement.textContent = option.label
//         buttonElement.style.backgroundColor = option.color
//         return buttonElement
//     })
// }
// const elements = makeColorPickerOptions(colorPickerOptions)
// console.log(elements);

// colorPickerContainerElement.append(...elements)



const users = [
  {
    id: "701b29c3-b35d-4cf1-a5f6-8b12b29a5081",
    name: "Moore Hensley",
    email: "moorehensley@indexia.com",
    eyeColor: "blue",
    phone: "+1 (848) 556-2344",
    friends: ["Sharron Pace"],
    isActive: false,
    balance: 2811,
    skills: ["ipsum", "lorem"],
    gender: "male",
    age: 37,
  },
  {
    id: "7a3cbd18-57a1-4534-8e12-1caad921bda1",
    name: "Sharlene Bush",
    email: "sharlenebush@tubesys.com",
    eyeColor: "blue",
    phone: "+1 (855) 582-2465",
    friends: ["Briana Decker", "Sharron Pace"],
    isActive: true,
    balance: 3821,
    skills: ["tempor", "mollit", "commodo", "veniam", "laborum"],
    gender: "female",
    age: 16,
  },
  {
    id: "88beb2f3-e4c2-49f3-a0a0-ecf957a95af3",
    name: "Ross Vazquez",
    email: "rossvazquez@xinware.com",
    eyeColor: "green",
    phone: "+1 (814) 593-3825",
    friends: ["Marilyn Mcintosh", "Padilla Garrison", "Naomi Buckner"],
    isActive: false,
    balance: 3793,
    skills: ["nulla", "anim", "proident", "ipsum", "elit"],
    gender: "male",
    age: 24,
  },
];

const listElem = document.querySelector(".user-list");


//  <li>
//    <h2>name</h2>
//    <p>age</p>
//    <span>eye color:</span>
//    <span style="background-color: #;"></span>
//  </li>;

function createUserMarkUp(users) {
    return users.map(user =>
    `
  <li>
    <h2>${user.name}</h2>
    <p>${user.age}</p>
    <span>eye color:</span>
   <span style="background-color: ${user.eyeColor};"></span>
 </li> `
    ).join('')
}
listElem.insertAdjacentHTML("beforeend", createUserMarkUp(users))
// listElem.innerHTML = createUserMarkUp(users)
// listElem.innerHTML = ""