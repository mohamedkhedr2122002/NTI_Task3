// // //////////////////////////word counter//////////////////////////
// // Ask the user to input a sentence
// let sentence = prompt("Enter a sentence:");

// // Split sentence into words
// let words = sentence.trim().split(/\s+/);

// // Count total words
// let totalWords = words.length;

// // Build the result string
// let result = `Total words: ${totalWords}\n`;
// for (let i = 0; i < words.length; i++) {
//   result += `${words[i]} => ${words[i].length} letters\n`;
// }

// // Show result
// alert(result);

/////////////////////Group Users by Age////////////////////

// let users = [
//   { name: "Ali", age: 22 },
//   { name: "Sara", age: 28 },
//   { name: "Mona", age: 35 },
//   { name: "Ahmed", age: 45 }
// ];

// // Object to store categorized users
// let groups = { Young: [], Middle: [], Old: [] };

// // Categorize each user
// for (let i = 0; i < users.length; i++) {
//   let u = users[i];
//   if (u.age < 25) groups.Young.push(u);
//   else if (u.age <= 40) groups.Middle.push(u);
//   else groups.Old.push(u);
// }

// // Show result
// console.log(groups);
// alert(JSON.stringify(groups, null, 2));

//////////////////////////Flatten and Count Products//////////////////////////
// let categories = [
//   { category: "Fruits", products: ["Apple", "Banana", "Apple"] },
//   { category: "Vegetables", products: ["Carrot", "Apple"] },
//   { category: "Dairy", products: ["Milk", "Cheese"] }
// ];

// // Flatten + Count in one step
// let counts = categories
//   .flatMap(c => c.products)
//   .reduce((acc, p) => {
//     acc[p] = (acc[p] || 0) + 1;
//     return acc;
//   }, {});

// console.log(counts);
// alert(JSON.stringify(counts, null, 2));

//////////////////////////day2 task1////////////////////////////

// 1) Create array of 10 numbers (positive + negative)
// let numbers = [5, -3, 12, -7, 9, 0, -2, 15, -6, 8];

// // 2) Sum of positives + 4b) sum of all
// let sumPositive = 0;
// let sumAll = 0;

// // 3) for loop + continue
// for (let i = 0; i < numbers.length; i++) {
//   let num = numbers[i];
//   sumAll += num;
//   if (num < 0) continue; // skip negatives
//   sumPositive += num;
// }

// // 4) Display results
// console.log("Sum of positive numbers:", sumPositive);
// console.log("Sum of all numbers:", sumAll);

// // 5) Modify array: add at end + remove first
// numbers.push(20);   // add new number at the end
// numbers.shift();    // remove first element

// console.log("Updated array:", numbers);

//////////////////////////day2 task2////////////////////////////

// 1) Create student object
// let student = {
//   name: "Ali",
//   age: 20,
//   grade: "B",
//   isGraduated: false
// };

// // 2) Display name and age
// console.log("Name:", student.name);
// console.log("Age:", student.age);

// // 3) Change grade
// student.grade = "A";

// // 4) Display all properties (keys)
// console.log("Keys:", Object.keys(student));

// // 5) Display all values
// console.log("Values:", Object.values(student));

// // 6) Add new property (email)
// student.email = "ali@example.com";

// // 7) Delete isGraduated and show updated object
// delete student.isGraduated;
// console.log("Updated Student:", student);


//////////////////////////day2 task3////////////////////////////



let students = [
  { name: "Ali", age: 20, grade: "A", isGraduated: true },
  { name: "Sara", age: 22, grade: "B", isGraduated: false },
  { name: "Omar", age: 19, grade: "C", isGraduated: true }
];

// Calculate 
let totalAge = 0, graduated = 0, notGraduated = 0;
for (let i = 0; i < students.length; i++) {
  totalAge += students[i].age;
  students[i].isGraduated ? graduated++ : notGraduated++;
}
let avgAge = totalAge / students.length;


students.forEach(s => {
  console.log("Keys:", Object.keys(s));
  console.log("Values:", Object.values(s));
});

// Add 
let newStudent = { name: "Mona", age: 21, grade: "A", isGraduated: false };
newStudent.email = "mona@example.com";
students.push(newStudent);

// Delete 
students.forEach(s => delete s.isGraduated);

//Display results
console.log("Student Names:", students.map(s => s.name));
console.log("Average Age:", avgAge);
console.log("Graduated:", graduated, "Not Graduated:", notGraduated);
console.log("Updated Students:", students);
