// шаблон intersectionObserver(callback, options)

const lazyImages = document.querySelectorAll(".feed-img");
console.dir(lazyImages)

const callback = (entries, observer) => {
    console.log(entries);
    
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            console.log(entry.target);
            entry.target.src = entry.target.dataset.src
            observer.unobserve(entry.target)
        }
    })
} 
const options = {
    rootMargin: "0px 0px 75px 0px",
    treshold: 0
}
const observer = new IntersectionObserver(callback, options)
console.log(observer);

lazyImages.forEach(img => {
    console.log(img);
    
    observer.observe(img)
})