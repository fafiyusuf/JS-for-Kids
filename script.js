// 👋 Welcome to JavaScript!

// This is a comment
// JavaScript ignores comments
// We use comments to explain our code

// 1️⃣ Console log
// console.log() is used to print messages
// It shows messages in the browser console

console.log("Hello, JavaScript!");
// console.log("I am learning JavaScript 🎉");

// // // 2️⃣ JavaScript can do math
console.log(5 + 3);

// console.log(10 * 2);
// // // 3️⃣ JavaScript can store data
let name = "Yohana";
let age = 9;

console.log("My name is " + name);
console.log("I am " + age + " years old");


// // 4️⃣ JavaScript can talk to users
 let Name = prompt("What is your name?");
alert("Hello, " + Name + "!");













//DAY 2️⃣: Data Types and Comparisons








//Example:
let Age = 12;

console.log(Age > 10);   // true
console.log(Age < 10);   // false
console.log(Age == 12);  // true
console.log(Age != 15);  // true

// 5️⃣ Data Types: String, Number, Boolean
let studentName = "Alex";     // text
let studentScore = 95;         // number
let isStudent = true;          // true/false

console.log("— Data Types —");
console.log("studentName:", studentName, "type:", typeof studentName); // "string"
console.log("studentScore:", studentScore, "type:", typeof studentScore); // "number"
console.log("isStudent:", isStudent, "type:", typeof isStudent); // "boolean"

// 6️⃣ Comparison Operators (> < == !=)
let yourAge = 12;
console.log("— Comparisons —");
console.log("Is yourAge > 10?", yourAge > 10);   // true
console.log("Is yourAge < 10?", yourAge < 10);   // false
console.log("Is yourAge == 12?", yourAge == 12); // true
console.log("Is yourAge != 15?", yourAge != 15); // true

// 7️⃣ Logical Operators: AND (&&), OR (||), NOT (!)
let hasHomework = false;
console.log("— Logical AND (&&) —");
console.log(true && true);    // true
console.log(true && false);   // false

console.log("— Logical OR (||) —");
console.log(true || false);   // true
console.log(false || false);  // false

console.log("— Logical NOT (!) —");
console.log(!true);           // false
console.log(!false);          // true

// 8️⃣ Real-life logic example
// If age > 10 AND NOT hasHomework → you can play 🎮
let canPlay = yourAge > 10 && hasHomework == false;
console.log("Can play games?", canPlay); // true if old enough and no homework

// Re-check comparisons with a different age
let ageCheck = 9;
console.log(ageCheck > 10);   // false
console.log(ageCheck < 10);   // true
console.log(ageCheck == 9);   // true
console.log(ageCheck != 15);  // true