// Que-1) Write a function sayHello() that prints "Hello javascript"

// function sayHello() {
//   console.log("Hello Javascript");
// }

// sayHello();

// Que-2) Create a function add(a,b) returns sum and log the result

// function add(a, b) {
//   return a + b;
// }

// let sum = add(10, 30909090);
// console.log(sum);

// Que-3) Write a function with a default parameter name = "Guest" that prints "Hi <name>"

// function user(name = "Guest") {
//   console.log(`Your Name is : ${name}`);
// }

// user();

// Que-4) Use rest parameters to make a function that adds unlimited numbers..

// function unlimitednumbers(...val) {
//   //   console.log(val);
//   let sum = 0;
//   val.forEach(function (val) {
//     sum += val;
//   });
//   console.log(sum);
// }

// unlimitednumbers(1, 2, 3, 4, 5, 6, 7, 8);

// By for loop

// function unlimitednumbers(...val) {
//   let sum = 0;
//   for (let i = 0; i < val.length; i++) {
//     sum += val[i];
//   }
//   console.log(sum);
// }

// unlimitednumbers(1, 2, 3, 4, 5, 6, 7, 8);

// Using reduce

// function unlimitednumbers(...val) {
//   let ans = val.reduce(function (acc, val) {
//     return acc + val;
//   }, 0);

//   console.log(ans);
// }

// unlimitednumbers(1, 2, 3, 4, 5, 6, 7, 8);

// Que-5) Create an IIFE that prints "I runs instuntly";

// (function () {
//   console.log("I runs instuntly");
// })();

// Que-6) Make a nested function where the inner one prints a variable from the outer one

// function outside() {
//   let a = 10;
//   function inside() {
//     console.log(a);
//   }
//   inside();
// }

// outside();

//  7. Create an array of 5 fruits. Add one at the end and
//  remove one from the beginning.

// let arr = ["Porsche", "BMW", "Audi", "Mercy", "Mustang"];

// arr.push("ferrari");
// arr.unshift("Fortuner");

// console.log(arr);

// 8. Use a `for` loop to print all elements of an array.

// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// for (let i = 0; i < arr.length; i++) {
//     console.log(arr[i]);

// }

//  9. Create an object `person` with keys `name`, `age`,
//  and `city`, and print each key’s value.

// let obj = {
//   name: "Parshva",
//   age: 20,
//   city: "Visnagar",
// };

// for (let val in obj) {
//   console.log(val, obj[val]);
// }

// console.log(obj['name'])

//  10. Use `setTimeout()` to log `"Time’s up!"` after 2
//  seconds.

// let ans = setTimeout(function () {
//   console.log("Hello world");
// }, 5000);

// console.log(ans);

