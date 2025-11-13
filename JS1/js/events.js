const targetBtn = document.querySelector(".js-target-btn")
const addListenerBtn = document.querySelector(".js-add-listener")
const removeListenerBtn = document.querySelector(".js-remove-listener");


// targetBtn.addEventListener("click, callback - функція обробник(handler)")
// targetBtn.addEventListener("click", () => console.log("click"))



// не потрібно так писати!!!
// function handleClick() {
//     console.log("click");
// }


// потрібно так писати!!!
// handleSubjectEvent - є завжди handle назва та подія

// 1
// targetBtn.addEventListener("click", handleTargetBtnClick);
// function handleTargetBtnClick() {
//     console.log("click");
// }



// 2
// subjectEventHadler - елемент, подія, Hadler

// targetBtn.addEventListener("click", targetBtnClickHandler);
// function targetBtnClickHandler() {
//   console.log("click");
// }



// 3
// onSubjectEvent

// targetBtn.addEventListener("click", onTargetBtnClick);
// function onTargetBtnClick() {
//   console.log("click");
// }

// addListenerBtn.addEventListener("click", (event) => {
//     // console.log(event);
//     // console.log(event.target);
//     // console.log(event.currentTarget);
//     // targetBtn.addEventListener("click", onTargetBtnClick)
//     targetBtn.addEventListener("click", onTargetBtnClick)

// })

// removeListenerBtn.addEventListener("click", () => {targetBtn.removeEventListener("click", onTargetBtnClick
// )})


// const form = document.querySelector(".js-register-form");
// console.log(form);
// form.addEventListener("submit", onFormSubmit)
// function onFormSubmit(event) {
//   event.preventDefault()
//   // console.log("target:", event.target);
//   console.log("currentTarget:", event.currentTarget.elements.email.value);
//   console.log("currentTarget:", event.currentTarget.elements.password.value);
//   const formElements = event.currentTarget.elements
//   const email = formElements.email.value
//   const password = formElements.password.value

//   const subscription = formElements.subscription.value
//   console.log(email, password, subscription);

//   // const formData = {
//   //   email,
//   //   password,
//   //   subscription
//   // }

//   const formData = new formData(event.currentTarget)
//   formData.forEach((value, name) => {
//     console.log("value", value);
//     console.log("name", name);
    
//   })
// }


const refs = {
  input: document.querySelector(".js-input"),
  nameLabel: document.querySelector(".js-button > span"),
  licenseCheckbox: document.querySelector(".js-license"),
  btn: document.querySelector(".js-button"),
};
refs.input.addEventListener("input", onInputChange)
refs.licenseCheckbox.addEventListener("change", onLicenseChange)
function onInputChange(event) {
    refs.nameLabel.textContent = event.currentTarget.value
}
function onLicenseChange(event) {
  refs.btn.disabled = !event.currentTarget.checked
}