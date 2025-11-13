// keydown

// const refs = {
//   clearBtn: document.querySelector(".js-clear"),
//   output: document.querySelector(".js-output"),
// };
// console.log(refs.output);
// window.addEventListener("keydown", onKeyPress)

// function onKeyPress(event) {
//     // console.log(event);
//     // console.log("event key", event.key);
//     // console.log("event code", event.code);
    
//     refs.output.textContent = refs.output.textContent + event.key
//     console.log(refs.output.textContent);
// }

// refs.clearBtn.addEventListener("click", onClearBtnClick)

// function onClearBtnClick(event) {
//     refs.output.textContent = ""
// }






// події миші

const circleElem = document.querySelector(".js-circle");

// mousemove
// circleElem.addEventListener("mousemove", onCircleElemMove)
// function onCircleElemMove(event) {
//   console.log(event);
// }


// mouseover
// circleElem.addEventListener("mouseover", onCircleElemOver)
// circleElem.addEventListener("mouseout", onCircleElemLeave)


// function onCircleElemOver(event) {
//     console.log(event.currentTarget);
//   const circle = event.currentTarget;
//   circle.classList.add("circle-active");
// }


// function onCircleElemLeave(event) {
//     console.log(event.currentTarget);
//   const circle = event.currentTarget;
//   circle.classList.remove("circle-active")
// }



const refs = {
  openModalBtn: document.querySelector('[data-action="open-modal"]'),
  closeModelBtn: document.querySelector('[data-action="close-modal"]'),
  backdrop: document.querySelector('.js-backdrop')
}

refs.openModalBtn.addEventListener("click", onOpenModal)
refs.closeModelBtn.addEventListener("click", onCloseModal)
refs.backdrop.addEventListener("click", onBackdropClick)


function onOpenModal(event) {
  window.addEventListener("keydown", onEscKeypress)
  document.body.classList.add("show-modal")
}
function onCloseModal(event) {
  document.body.classList.remove("show-modal")
  window.removeEventListener("keydown", onEscKeypress)
}
function onBackdropClick(event) {
  // console.log("event.currentTarget:", event.currentTarget);
  // console.log("event.target", event.target);

  if (event.currentTarget === event.target) {
    onCloseModal()
  }
}

function onEscKeypress(event) {
  console.log(event);
  
  if (event.code === 'Escape') {
    onCloseModal()
  }
}
