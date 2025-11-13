// console.log(Boolean(1));
// console.log(Boolean("Hello"));
// console.log(Boolean(""));
// console.log(Boolean(NaN));
// console.log(Boolean(null));
// console.log(Boolean(undefined));
// console.log(Boolean(0));


// const a = 1;
// const b = 2;
// const c = 3;
// const result = (a < b) && (b < c);
// console.log(result);

// const result2 = (a > b) && (b < c);
// // const result2 = (1 > 2) false && (2 < 3) true
// console.log(result2);

// const a = 1;
// const b = "Hello";
// const c = null;
// // const result3 = a && b;
// const result3 = c && b;
// console.log(result3);
// console.log(1 && undefined && 5 && "Hello");


// const a = 1;
// const b = 2;
// const c = 3;
// // const result = (a < b) || (c > b);
// // const result = (a < b) || (c < b) || (a > c);
// // console.log(result)

// const result3 = "false" || 0 || "hello";
// console.log(result3)


// const a = false;
// const b = !a;
// console.log(b)
// console.log(a)

// const a = null;
// const name = "Liza";
// const result = a ?? name;
// console.log(result)

let lastName = "Prokopenko";
let firstName = null;
let nickName = "kolyasochnik";
alert(firstName ?? lastName ?? nickName);
