// let x;
// let y = null;
// let notANumber = 0 / 0;
// let person = { name: "Tony", age: 30 };
// let numbers = [1, 2, 3];
// let id = Symbol("id");
// let bigNumber = 9007199254740991n;

// console.log(x);
// console.log(y);
// console.log(notANumber);
// console.log(person.name);
// console.log(numbers[0]);
// console.log(id);
// console.log(bigNumber);


const websiteUrl = "testamplify.com";
const maxRetries = 3;
const timeout = 30000

let currentPage = 'login';
let testResult = [];
let errorCount = 0;

currentPage = 'Dashboard';
errorCount = errorCount + 1;

console.log('Website:',websiteUrl);
console.log('Current page:', currentPage);
console.log('Error Count:', errorCount);

// websiteUrl = "Codify.com"

