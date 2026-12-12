let groceryList = [ 'eggs', 'almond milk', 'bread', 'cake' ];
console.log(groceryList[0]);
console.log(groceryList[1]);
console.log(groceryList.length);

let testUsers = [ "John Doe", "Jane Smith", "admin user" ];
let testPasswords = [ "purpleHat", "tuesdayHeartbreak", "smartTV" ];



//push
console.log(testUsers);

testUsers.push("new tester");
console.log(testUsers);

//unshift
testUsers.unshift('new element');
console.log(testUsers);

//slice
testUsers.slice(1);
console.log(testUsers);

//includes
console.log(testUsers.includes('Jane Smith'))



//objects
let card = {
    fullName: 'Gail Giles',
    email: 'gail@gmail.com'
}

console.log(card.fullName);
console.log(card['email']);

let testUser1 = {
    username: 'John Doe',
    password: 123456,
    email: 'john.email.com',
    role: 'admin',
    isActive: true
}

console.log(testUser1.username);
console.log(testUser1.isActive);



let testConfig = {
    baseUrl: "testapp.com",
    browsers: ['chromium', 'firefox', 'webkit'],
    credentials: {
        admin: {
            username: 'admin',
            password: 'admin123'
        }
    }
}

// console.log(testConfig.browsers[1]);
console.log(testConfig.credentials.admin.username);
