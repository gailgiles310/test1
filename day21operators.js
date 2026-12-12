let username = 'testuser';
let password = 'correctpass';
let loginAttempts = 0;
const maxAttempts = 3;

loginAttempts = loginAttempts + 1;

let remainingAttempts = maxAttempts - loginAttempts
let totalTests = 5 * 3;
let averageTime = 150 / 5;

console.log('Login Attempts:', loginAttempts);
console.log('Remaining Attempts:', remainingAttempts);
console.log('Total Tests:', totalTests);
console.log('Average Time:', averageTime);

let expectedTitle = 'Dashboard';
let actualTitle = 'Dashboard';
let expectedCount = 5;
let actualCount = 5;

// actualTitle === expectedTitle;
// actualCount === expectedCount;

// loginAttempts < maxAttempts;
// loginAttempts > 0;
// password !== '';

console.log('Titles match:', actualTitle === expectedTitle);
console.log('Counts match:', actualCount === expectedCount);
console.log('Attempts less than max:', loginAttempts < maxAttempts);
console.log('Attempts greater than 0:', loginAttempts > 0);
console.log('Password not empty:', password !== '');
console.log("\"5\" == 5 is:", "5" == 5);
console.log("\"5\" === 5 is:", "5" === 5);

// conditional logic
let userRole = 'admin';

if (username === 'testuser' && password === 'correctpass') {
    console.log('Login successful');
    isLogged = true
} else if (loginAttempts >= maxAttempts){
    console.log('Too many failed attempts, account is locked');
} else {
    console.log('Invalid credentials, try again.');
}

//switch statement
let testResult = 'pass';

switch (testResult){
    case 'pass':
        console.log('Test passed');
        break;
    case 'fail':
        console.log('Test failed');
        break;
    case 'skip':
        console.log('Test skipped');
        break;
    default:
        console.log('Unknown test result');
        break;
}

// AND Operators 
let pageLoaded = true;
let elementVisible = true;
let dataReady = false;

if (pageLoaded && elementVisible && dataReady ){
    console.log('Ready to test');
}

// OR Operators 
if ( userRole === 'admin' || username === 'admin' ){
    console.log('Authorized user');
}

// ! Operators 

if (!dataReady){
    console.log('Still loading data');
}


