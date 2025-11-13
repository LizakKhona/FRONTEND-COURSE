// Поширення подій


// const refs = {
//     parent: document.querySelector("#parent"),
//     child: document.querySelector("#child"),
//     innerChild: document.querySelector("#inner-child")
// }

// refs.parent.addEventListener("click", onParentClick)
// refs.child.addEventListener("click", onChildClick)
// refs.innerChild.addEventListener("click", onInnerChildClick)


// function onParentClick(event) {
//     // console.log("onParentClick");
//     console.log("onParentClick-event.target", event.target);
//     console.log("onParentClick-event.currentTarget", event.currentTarget);
// }
// function onChildClick(event) {
//     // console.log("onChildClick");
//     console.log("onChildClick-event.target", event.target);
//     // console.log("onChildClick-event.currentTarget", event.currentTarget);
// }
// function onInnerChildClick(event) {
//     console.log("onInnerChildClick");
//     console.log("onInnerChildClick-event.target", event.target);
//     console.log("onInnerChildClick-event.currentTarget", event.currentTarget);
// }



// Делегація подій

// const containerElem = document.querySelector(".js-container")
// containerElem.addEventListener("click", onButtonClick)

// function onButtonClick(event) {
//     if (event.target.nodeName !== "BUTTON") {
//         return
//     }
//       console.log(event.target.textContent);
//       console.log(event.target.nodeName);
//       console.log(event.target);
// }


// const addButton = document.querySelector(".js-add-button");
// addButton.addEventListener("click", onAddButtonClick)

// let labelCountBtn = 8;

// function onAddButtonClick(event) {
//     const btn = document.createElement("button")
//     btn.type = "button"
//     btn.textContent = `button ${labelCountBtn}`
//     labelCountBtn += 1
//     containerElem.appendChild(btn)
// }




// const tagsContainer = document.querySelector(".js-tags");
// tagsContainer.addEventListener("click", onTagButtonClick)

// let selectedTag = null;
// function onTagButtonClick(event) {
//     if (event.target.nodeName !== "BUTTON") {
//         return;
//     }

//     const currentActiveButton = document.querySelector(".tags__btn--active");
//     if (currentActiveButton) {
//         currentActiveButton.classList.remove("tags__btn--active");
//     }

//     const nextActiveButton = event.target;
//     nextActiveButton.classList.add("tags__btn--active");

//     selectedTag = nextActiveButton.dataset.value
//     console.log(selectedTag);
// }




const tagsContainer = document.querySelector(".js-tags");
tagsContainer.addEventListener("click", onTagButtonClick);

// Множинний вибір
// const selectedTag = [];
const selectedTag = new Set();
// console.log(selectedTag);

function onTagButtonClick(event) {
  if (event.target.nodeName !== "BUTTON") {
    return;
  }

  // event.target.classList.toggle("tags__btn--active");
  // selectedTag.push(event.target.dataset.value);
  // console.log(selectedTag);

  const btn = event.target;
  const tag = btn.dataset.value;
  const isActive = btn.classList.contains("tags__btn--active");
  if (isActive) {
    selectedTag.delete(tag);
  } else {
    selectedTag.add(tag);
  }
  console.log(selectedTag);

  btn.classList.toggle("tags__btn--active");
}