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

// Level 2

// Que-1)Write a higher-order function `runTwice(fn)` that
//  takes another function and executes it two times.

// function runTwice(fn) {
//   fn();
//   fn();
// }

// runTwice(function fn() {
//   console.log("Hello Parshva");
// });

// Que-2) Create one pure function that always returns the
//  same output for a given input, and one impure
//  function using a global variable.

// Pure Function

// function pure(a, b) {
//   console.log(a + b);
// }

// pure(1, 9);
// pure(1, 9);

// impure function

// let a = 10;

// function impure(b) {
//   console.log(a + b);
//   a++;
// }

// impure(20);
// impure(20);
// impure(20);

// Que-3). Write a function that uses object destructuring
//  inside parameters to extract and print `name` and
//  `age`.

// function abcd({ name, age }) {
//   console.log(name, age);
// }
// abcd({ name: "Parshva", age: 20 });

// Que-4) Demonstrate the difference between normal
//  function and arrow function when used as object
//  methods (the `this` issue).

// let obj = {
//   name: "parshva",
//   age: 20,
//   fnc: function () {
//     console.log(this);
//     // This return object means comman function return object
//   },
// };

// obj.fnc();

// let obj = {
//   name: "parshva",
//   age: 20,
//   fnc: () => {
//     console.log(this);
//     // This return Window because arrow function takes the value of parent and parent is obj and obj value is window
//   },
// };

// obj.fnc();

// obj.fnc();

// let obj = {
//   name: "parshva",
//   age: 20,
//   fnc: function () {
//     function a() {
//       console.log(this);
//     }
//     a();
//     // function ke under jo function hota hai wo window value return karta hai
//   },
// };

// obj.fnc();

// let obj = {
//   name: "parshva",
//   age: 20,
//   fnc: function () {
//     let a = () => {
//       console.log(this);
//     };
//     a();

//     // function ke under jo arrow hota hai wo object value return karta hai because arrow function apne parent ki value leta hai or yaha uska parent hia function uski value hai object.
//   },
// };

// obj.fnc();

// Que-5) Given an array of numbers, use `map()` to create a
//  new array where each number is squared.

// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// let newarr = arr.map((val) => {
//   return val * val;
// });

// console.log(newarr);

// Que-6) Use `filter()` to get only even numbers from an
//  array.

// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 90, 80, 23, 22, 24];

// let newarr = arr.filter(function (val) {
//   return val % 2 === 0;
// });

// console.log(newarr);

// Que-7)Use `reduce()` to find the total salary from an array
//  of numbers `[1000, 2000, 3000]`.
// let salary = [12424, 22422, 32190];
// let re = salary.reduce((acc, val) => {
//   return acc + val;
// }, 0);

// console.log(re);

// Que-8)Create an array of names and use `some()` and
//  `every()` to test a condition (e.g., all names longer than
//  3 chars).

// let names = ["arrsafd", "asdfa", "asdfasd", "asdfsadfa", "sdafadasfadf", "a"];

// let a = names.some(function (val) {
//   return val.length > 3;
// });

// console.log(a);

// let b = names.every(function (val) {
//   return val.length > 3;
// });

// console.log(b);

// Que-9) 9. Create an object `user` and test the behavior of
//  `Object.freeze()` and `Object.seal()` by
//  adding/changing keys.

// let obj = {
//   name: "Parshva",
//   age: 20,
// };

// // Object.freeze(obj);
// obj.name = "Patel";
// console.log(obj["name"]);
// // No changes can done after the object is freeze

// obj.email = "P@p.com";
// console.log(obj['email']);

// let obj = {
//   name: "Parshva",
//   age: 20,
// };

// Object.seal(obj);
// obj.name = "Patel";
// console.log(obj);

// obj.email = "P@p.com";

// name shoud be changed in object . seal

// Que-10)Create a nested object (`user → address → city`) and
//  access the city name inside it.

// let obj = {
//   name: "Parshva",
//   age: 20,
//   address: {
//     city: "Visnagar",
//   },
// };
// console.log(obj.address.city);
// inta na lamba nai likh na ho to destructure kar sakte ho

// let city = obj.address.city;
// console.log(city);


