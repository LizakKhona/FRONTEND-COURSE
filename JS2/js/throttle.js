const coordsOutputEl = document.querySelector(".js-coords");
console.log(coordsOutputEl);


const throttleMouseMove = _.throttle(onCoordsOutputElMouseMove, 1000);
let mouseMoveCounter = 0
// window.addEventListener("mousemove", onCoordsOutputElMouseMove);
window.addEventListener("mousemove", throttleMouseMove);

function onCoordsOutputElMouseMove(event) {
    mouseMoveCounter += 1
    coordsOutputEl.textContent = `Кількість викликів функцій: ${mouseMoveCounter}, 
    x: ${event.clientX},
    y: ${event.clientY}`;    
}
