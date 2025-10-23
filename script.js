// function sum(a, b) {
//   result = a + b;
//   return result;
// };

// console.log(sum(5, 6));

// let sum = (a, b) => {
//   return a + b;
// }

// console.log(sum(5, 6));

// const sum = (a, b) => {
//   return a + b;
// }

// console.log(sum(5, 6));

// let multiply = (a, b) => {
//   return a * b;

// }

// console.log(multiply(5, 5));

// let myNamefunc = (Name) => {
//   return Name;

// }

// console.log(myNamefunc("Aabid ahmad wani"));

// function countVowels(str) {
//   let count = 0;
//   for (const char of str) {
//     if (
//       char === "a" ||
//       char === "e" ||
//       char === "i" ||
//       char === "o" ||
//       char === "u"
//     ) {
//       count++;
//     }
//   }
//   return count;
// }

// console.log(countVowels("abcdefghijklmnopqrstuvwxyz"));

// let countVowels = (str) => {
//   let count = 0;
//   for (const char of str) {
//     if (
//       char === "a" ||
//       char === "e" ||
//       char === "i" ||
//       char === "o" ||
//       char === "u"
//     ) {
//       count++;
//     }
//   }
//   return count;
// };

// console.log(countVowels("abcdefghijklmnopqrstuvwxyz"));

// function hello() {
//   console.log("hello world!");
// }

// function printHello(callback) {
//   callback();
// }

// printHello(hello);

// function greet(myName) {
//   console.log("Hello " + myName);
// }

// function processUserInput(callback) {
//   let myName = "Abid";
//   callback(myName);
// }

// processUserInput(greet);

// let arr = ["india", "australia", "england"];

// arr.forEach((value, idx) => {
//   console.log(value, idx);
// });

// let numbers = [1, 2, 3, 4];

// numbers.forEach((value, idx, numbers) => {
//   console.log(value * 2, idx, numbers);
// });

// let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9];

// nums.forEach((val) => {
//   console.log(val * val);

// });

// let arr = [1, 2, 3, 4];

// let newArr = arr.map((val) => {
//   return val * 3;
// });

// console.log(newArr);

// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];

// let evenArr = arr.filter((val) => {
//   return val % 2 === 0;
// });

// console.log(evenArr);

// let arr = [1, 2, 3, 4];

// let sumArr = arr.reduce((previousValue, currentValue) => {
//   return previousValue + currentValue;
// });

// console.log(sumArr);

// let arr = [1, 9, 6, 8, 7, 6];

// let highestNum = arr.reduce((previousValue, currentValue) => {
//   return previousValue > currentValue ? previousValue : currentValue;
// });

// console.log(highestNum);

// let arr = [1, 9, 6, 8, 7, 6];

// let smallestNum = arr.reduce((previousValue, currentValue) => {
//   return previousValue < currentValue ? previousValue : currentValue;
// });

// console.log(smallestNum);

// let marks = [87, 90, 95, 36, 52, 99, 88];

// let toppers = marks.filter((val) => {
//   return val >= 90;
// });

// console.log(toppers);

// let n = prompt("enter a number");

// let arr = [];

// for (let i = 1; i <= n; i++) {
//   arr[i - 1] = i;
// }

// console.log(arr);

// let sumOfN = arr.reduce((prev, curr) => {
//   return prev + curr;
// });

// console.log(sumOfN);

// let productOfN = arr.reduce((prev, curr) => {
//   return prev * curr;
// });

// console.log(productOfN);
