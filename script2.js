// 👋 Day 2: Data Types & Logic

// 1️⃣ Data Types

let name = "Alex";      // text
let age = 12;           // number
let isHappy = true;     // yes or no

console.log(name);
console.log(age);
console.log(isHappy);
// 2️⃣ JavaScript knows the type

console.log(typeof name);
console.log(typeof age);
console.log(typeof isHappy);
// 3️⃣ Comparisons (asking questions)

console.log(age > 10);
console.log(age < 10);
console.log(age == 12);
console.log(age != 15);
// 4️⃣ AND (&&) — both must be true

let hasHomework = false;

console.log(age > 10 && hasHomework == false);
// 5️⃣ OR (||) — one is enough

console.log(age < 10 || hasHomework == false);
// 7️⃣ Real-life example

let canPlay = age > 10 && hasHomework == false;
console.log(canPlay);
