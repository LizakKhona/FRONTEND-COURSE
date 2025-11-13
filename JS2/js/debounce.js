const inputElement = document.querySelector(".js-input");
const textElement = document.querySelector(".js-output");

let inputCounter = 0;

// inputElement.addEventListener("input", onInputElementChange)
inputElement.addEventListener("input", _.debounce(onInputElementChange, 1000));

function onInputElementChange(event) {
    inputCounter += 1

    textElement.textContent = `Кількість викликів функцій: ${inputCounter},
    значення: ${event.target.value}`
}