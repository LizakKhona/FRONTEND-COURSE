const lazyImages = document.querySelectorAll("[loading='lazy']")
console.log(lazyImages);

lazyImages.forEach(img => {
    img.addEventListener("load", onLoadImg)
})
function onLoadImg(event) {
    console.dir(event.target);
    const targetImg = event.target
    targetImg.classList.add("appear");
}