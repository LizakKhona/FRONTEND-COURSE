const someObject = {
    x: 52, 
}
console.log(someObject);
const copySomeObject = Object.create(someObject)
console.log(copySomeObject);

copySomeObject.y = 100
console.log(copySomeObject);
console.log(copySomeObject.y);
console.log(copySomeObject.x);
console.log(copySomeObject.hasOwnProperty("x"));


const objectThree = Object.create(copySomeObject)
console.log(objectThree);

objectThree.w = 200
console.log(objectThree);

