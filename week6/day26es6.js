// 1. Arrow functions
function greet(username) {
  return 'Hello, ' + username;
}
const greetArrow = (username) => {
  return `Hello, ${username}`;
};
const greetShort = username => `Hello, ${username}`;

console.log(greet('giles'))
console.log(greetArrow('giles'))
console.log(greetShort('giles'))


// 2. Template literals
const testUser = 'John Doe';
const testEnvironment = 'staging';
const testCount = 5;

const oldMessage = 'Running ' + testCount + ' tests for user ' + testUser + ' in ' + testEnvironment;
const newMessage = `Running ${testCount} tests for user ${testUser} in ${testEnvironment}`;

console.log(oldMessage);
console.log(newMessage);


// 3. Destructuring
const testConfig = {
  baseUrl: 'https://insurance.roadtoqa.com',
  timeout: 30000,
  retries: 2,
};


// const baseUrl = testConfig.baseUrl;
// const timeout = testConfig.timeout;
// const retries = testConfig.retries;

// console.log(baseUrl, timeout, retries);


const { baseUrl, timeout, retries } = testConfig;
console.log(baseUrl, timeout, retries);


// 4. Spread operator
const basicTests = ['login', 'logout'];
const advancedTests = ['api test', 'performance test'];
const allTests = [...basicTests, ...advancedTests, 'security test'];
console.log(allTests);

const defaultConfig = { timeout: 3000, retries: 3 };
const customConfig = { ...defaultConfig, browser: 'firefox' };
console.log(customConfig);


// 5. Default parameters
const runTest = (testName, browser = 'chromium', timeout = 3000) =>
  `${testName} on ${browser} with ${timeout}ms timeout`;

console.log(runTest('Login test')); // Login test on chromium with 3000ms timeout
console.log(runTest('Login test', 'firefox')); // Login test on firefox with 3000ms timeout
console.log(runTest('Login test', 'firefox', 6000)); // Login test on firefox with 6000ms timeout

// 6. Enhanced object literals
const username = 'testuser';
const password = 'testpass';
const user1 = { username: username, password: password };
const user2 = { username, password };
console.log(user1);
console.log(user2);

const admin1 = {
  name: 'admin',
  login: function () { return 'Logged in'; },
};
const admin2 = {
  name: 'admin',
  login() { return 'Logged in'; },
};
console.log(admin1.login());
console.log(admin2.login());



// 7. Practice, Practice, Practice

//concatenation
const testPerson = "Giles";
const browserName = "chromium";
const result = "passed";

console.log( testPerson + " is using " + browserName + ", and the test " + result + ".");

//Using Template literal
let practice = (testPerson, browserName = "chromium", result = "passed") => 
console.log(`${testPerson} is using ${browserName}, and the test ${result}.`);

practice(testPerson, browserName, result);


/* Write your own function with a default browser,like openSite(url, browser = "chromium").
call it 3 ways: with no browser, with firefox and with webkit.*/

let openSite = (url, browser="chromium")=> console.log(`Opening ${url} in ${browser}`);

openSite("https://site.com");
openSite("https://site.com", "firefox");
openSite("https://site.com", "webkit");
