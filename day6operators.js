let username = 'testuser';
let password = 'correctpass';
let loginAttempts = 0;
const maxAttempts = 3;

loginAttempts = loginAttempts + 1;
let remainingAttempts = maxAttempts - loginAttempts;
let totalTests = 5 * 3;
let averageTime = 150 / 5;

console.log('Login attempts:', loginAttempts);
console.log('Remaining attempts:', remainingAttempts);
console.log('Total tests:', totalTests);
console.log('Average time:', averageTime);

let expectedTitle = 'Dashboard';
let actualTitle = 'Dashboard';
let expectedCount = 5;
let actualCount = 5;

loginAttempts = 3;


console.log('Titles match:', actualTitle === expectedTitle);
console.log('Counts match:', actualCount === expectedCount);
console.log('Attempts less than max:', loginAttempts < maxAttempts);
console.log('Attempts greater than 0', loginAttempts > 0);
console.log('Password not empty:', password !== '');
console.log('5 == "5":', 5 == '5');
console.log('5 === "5":', 5 === '5');

