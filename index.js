//Exercise 1:Array Initialization and Property Access
let productCategories = [
  "Electronics",
  "Books",
  "Clothing",
  "Food",
  "Sports"
];

// First element
console.log(productCategories[0]);

// Last element
console.log(productCategories[productCategories.length - 1]);

// Total number of elements
console.log(productCategories.length);

// Change second element
productCategories[1] = "Furniture";

// Print modified array
console.log(productCategories);
//Exercise 2:Mutator Methods
let inventory = [10, 20, 30];

console.log(inventory);

// Add 40
inventory.push(40);
console.log(inventory);

// Remove last element
inventory.pop();
console.log(inventory);

// Add 0 at beginning
inventory.unshift(0);
console.log(inventory);

// Remove first element
inventory.shift();
console.log(inventory);

// Replace 20 with 25 and 35
inventory.splice(1, 1, 25, 35);

console.log(inventory);

//Exercise 3: Shallow Copying and Reference Trap
let originalScores = [90, 85, 78];

// Reference copy
let referenceCopy = originalScores;

referenceCopy[0] = 100;

console.log(originalScores);
console.log(referenceCopy);
//Exercise 4: Finding Elements
let studentNames = [
  "Alice",
  "Bob",
  "Charlie",
  "Alice",
  "David"
];

console.log(studentNames.indexOf("Alice"));

console.log(studentNames.lastIndexOf("Alice"));

console.log(studentNames.includes("Charlie"));

console.log(studentNames.includes("Eve"));

//Exercise 5: find() and findIndex()
let products = [
  { id: 1, name: "Laptop", price: 1200 },
  { id: 2, name: "Mouse", price: 25 },
  { id: 3, name: "Keyboard", price: 75 }
];

let product = products.find(p => p.id === 2);

console.log(product);

let index = products.findIndex(
  p => p.price > 1000
);

console.log(index);

//Exercise 6: some() and every()
let userAges = [18, 24, 33, 16, 40];

// At least one under 18?
console.log(
  userAges.some(age => age < 18)
);

// Everyone 18 or older?
console.log(
  userAges.every(age => age >= 18)
);

// Any multiple of 5?
console.log(
  userAges.some(age => age % 5 === 0)
);

//Exercise 7: Sorting and Reversing
let dataPoints = [42, 10, 500, 2, 77];

// Ascending
let asc = [...dataPoints].sort(
  (a, b) => a - b
);

console.log(asc);

// Descending
let desc = [...dataPoints].sort(
  (a, b) => b - a
);

console.log(desc);

// Reverse original
let reversed = [...dataPoints].reverse();

console.log(reversed);

//Exercise 8: concat(), join(), slice()
let arr1 = ["A", "B"];
let arr2 = ["C", "D"];

let sentenceParts = [
  "Hello",
  "world",
  "this",
  "is",
  "great"
];

// Combine arrays
let combined =
  arr1.concat(arr2);

console.log(combined);

// Join into string
console.log(
  sentenceParts.join(" ")
);

// Middle three
console.log(
  sentenceParts.slice(1, 4)
);
let arr1 = ["A", "B"];
let arr2 = ["C", "D"];

let sentenceParts = [
  "Hello",
  "world",
  "this",
  "is",
  "great"
];

// Combine arrays
let combined =
  arr1.concat(arr2);

console.log(combined);

// Join into string
console.log(
  sentenceParts.join(" ")
);

// Middle three
console.log(
  sentenceParts.slice(1, 4)
);
//Exercise 9: flat()
let nestedList = [
  1,
  [2, 3],
  [4, [5, 6]],
  7
];

console.log(
  nestedList.flat()
);

console.log(
  nestedList.flat(Infinity)
);

            //SECTION B:
           // Exercise 4: Finding Elements by Value and Index
let studentNames = ["Alice", "Bob", "Charlie", "Alice", "David"];

// First occurrence of Alice
console.log(studentNames.indexOf("Alice"));

// Last occurrence of Alice
console.log(studentNames.lastIndexOf("Alice"));

// Check if Charlie exists
console.log(studentNames.includes("Charlie"));

// Check if Eve exists
console.log(studentNames.includes("Eve"));

//Exercise 5: Advanced Search with Conditionals (find, findIndex)
let products = [
  { id: 1, name: "Laptop", price: 1200 },
  { id: 2, name: "Mouse", price: 25 },
  { id: 3, name: "Keyboard", price: 75 }
];

// Find product with id 2
let product = products.find(
  item => item.id === 2
);

console.log(product);

// Find index of first product costing more than 1000
let expensiveProductIndex = products.findIndex(
  item => item.price > 1000
);

console.log(expensiveProductIndex);

//Exercise 6: Checking Array Integrity (some, every)
let userAges = [18, 24, 33, 16, 40];

// Is at least one user under 18?
let under18 = userAges.some(
  age => age < 18
);

console.log(under18);

// Are all users 18 or older?
let allAdults = userAges.every(
  age => age >= 18
);

console.log(allAdults);

// Is any age a multiple of 5?
let multipleOfFive = userAges.some(
  age => age % 5 === 0
);

console.log(multipleOfFive);


