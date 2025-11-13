// // console.log(document);
// // console.log(document.body);
// // console.dir(document)

// // const firstElement = document.querySelector("p");
// // console.log(firstElement);

// // const secondElement = document.getElementById("element")
// // console.log(secondElement);

// // const thirdElement = document.querySelector(".first-element");
// // console.log(thirdElement);

// // const fourthElement = document.querySelector('[title="Hello"]')
// // console.log(fourthElement);


// // const paragraphElem = document.querySelectorAll("p")
// // console.log(paragraphElem);

// // paragraphElem.forEach(element => console.log(element));



// const elemRef = document.querySelector("#element")
// console.dir(elemRef)

// // add добавляє клас елементу
// elemRef.classList.add("red")
// elemRef.classList.add("green")

// // remove видаляє клас елемента
// elemRef.classList.remove("red")

// // contains перевіряє чи содержит елемент клас
// const isRed = elemRef.classList.contains("red");
// console.log(isRed);
// const isGreen = elemRef.classList.contains("green");
// console.log(isGreen);


// // toggle якщо нема у елемента класа то він додає цей клас а якщо є то убирає
// elemRef.classList.toggle("red")

// // elemRef.style.border = "2px solid green"
// // elemRef.style.padding = "10px"
// // elemRef.style.backgroundColor = "red"

// elemRef.style.cssText = "border: 2px solid green; padding: 10px; background-color: yellow"

// // tagName
// const titleElem = document.querySelector("h1")

// const titleElemTag = titleElem.tagName
// console.log(titleElemTag);

// // textContent
// console.log(titleElem.textContent);
// titleElem.textContent = "goodbye everybody"
// console.log(titleElem);

const listRef = document.querySelector("#elem")
listRef.firstElementChild.style.color = "red";
console.log(listRef);
listRef.lastElementChild.style.color = "blue"

console.log(listRef.children);

const listItems = [...listRef.children] 
console.log(listItems);


listItems.forEach(item => item.textContent += "!")