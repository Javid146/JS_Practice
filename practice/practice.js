/*
Rest and spread operators

You have:
const user = {
    name: "John",
    role: "admin",
    active: true,
    department: "QA"
};

Complete these tasks:
1. Create a shallow copy of user.
2. Change the copied user's role to "tester".
3. Prove that the original object's role hasn't changed.
4. Use destructuring and rest to extract name and collect the remaining properties into another object.
Bonus: What happens if you have a nested object inside user and modify that nested object through the copy?
*/

const user = {
    nam: "John",
    role: "admin",
    active: true,
    department: "QA"
};

const copy = { ...user }

copy.role = "tester";

if (user.role !== copy.role) {
    console.log("roles are not same")
}

const { nam, ...andRest } = copy
console.log(nam); // John
console.log(andRest);


/*
Truthy, falsy, ||, ??
Predict the output before executing:
console.log(0 || 100);
console.log(0 ?? 100);
console.log("" || "Default");
console.log("" ?? "Default");
console.log(false || true);
console.log(false ?? true);
console.log(null || "Hello");
console.log(undefined ?? "Hello");
console.log([] || "Default");
console.log({} ?? "Default");
console.log(NaN || 50);
console.log("0" || 100);
console.log("0" ?? 100);
Explain why each result occurs.

100 --> 0 is falsy
0 --> ?? is for null or undefined
Default --> "" is falsy, because there is no character in ""
"" 
true --> false is falsy
false --> ?? is for null or undefined
null --> || is for falsy or truthy. null is falsy
"Hello" --> ?? is for null or undefined
[] --> truthy
{} --> truthy
50 --> NaN is falsy
"0" --> truthy
"0" --> ?? is for null or undefined

*/


/*
Optional chaining

Consider:
const employee = {
    name: "Alex",
    department: {
        name: "QA",
        manager: {
            name: "David"
        }
    }
};


1. Print the manager's name using optional chaining.
2. Change the employee object so the manager property is missing.
3. Print the manager's name again without causing an error.
4. Use nullish coalescing to return "No manager assigned" when no manager exists.
*/

const employee = {
    namee: "Alex",
    department: {
        namme: "QA",
        manager: {
            name: "David"
        }
    }
};

console.log(employee.department?.manager?.namme)
delete employee.department.manager
console.log(employee.department?.manager?.namme)
console.log(employee.department?.manager?.namme ?? "No manager assigned")

//new task
const employee2 = {
    id: 101,
    name: "Alex",
    department: {
        name: "QA",
        manager: null,
        location: {
            city: "Vancouver",
            country: "Canada"
        }
    }
};

console.log(employee2.department?.manager?.name ?? "No manager assigned")
employee2.department.manager.name = "David"
console.log(employee2.department?.manager?.name)

const { name: emplName, department: { name, location: { city } } } = employee2
delete employee2.department.location
console.log(employee2.department?.location?.city ?? "Unknown")












// Task 7 — Strings and methods
// Requirements:
// 1. Remove whitespace from both ends.
// 2. Convert the message to lowercase.
// 3. Check whether it includes "failed".
// 4. Check whether it starts with "login".
// 5. Replace "invalid credentials" with "incorrect password".
// 6. Split the message into an array using ":".
// 7. Extract the first five characters.

const apiMessage = "  LOGIN FAILED: Invalid credentials  ";

// 1. Remove whitespace from both ends
const trimmed = apiMessage.trim();

// 2. Convert to lowercase
const lowerCase = trimmed.toLowerCase();

// 3. Check whether it includes "failed"
const hasFailed = lowerCase.includes("failed");

// 4. Check whether it starts with "login"
const startsWithLogin = lowerCase.startsWith("login");

// 5. Replace text
const updatedMessage = lowerCase.replace(
    "invalid credentials",
    "incorrect password"
);

// 6. Split using ":"
const arr = updatedMessage.split(":");

// 7. Extract first five characters
const firstFive = updatedMessage.substring(0, 5);

console.log(trimmed);
console.log(lowerCase);
console.log(hasFailed);
console.log(startsWithLogin);
console.log(updatedMessage);
console.log(arr);
console.log(firstFive);








// Task 8 — Map and Set collections
const users = [
    { id: 1, name: "John" },
    { id: 2, name: "Anna" },
    { id: 3, name: "Mike" }
];


// Requirements:
// 1. Create a Map where each user's ID is the key and their name is the value.
// 2. Add another user.
// 3. Retrieve Anna's name using her ID.
// 4. Check whether ID 3 exists.
// 5. Delete user ID 1.
// 6. Loop through the Map and print each key/value pair.
// Then create a Set from:
const browsers = [
    "Chrome",
    "Firefox",
    "Chrome",
    "Edge",
    "Firefox"
];

const myMap = new Map(...users)

myMap.set(4, "Javid")
console.log(myMap.has(3))
myMap.delete(1)

for (const [user, id] of users) {
    console.log(`${id} : ${user}`)
}

const mySet = new Set(...browsers)














const tests = [
    { name: "Login", status: "passed", duration: 1200 },
    { name: "Registration", status: "failed", duration: 2300 },
    { name: "Payment", status: "passed", duration: 1800 },
    { name: "Logout", status: "skipped", duration: 500 },
    { name: "Profile", status: "failed", duration: 1500 }
];



// Closures and independent counters
function createTestCounter() {

    let count = 0;
    return function () {

        ++count
        return count
    }
}

const loginCounter = createTestCounter()
const paymentCounter = createTestCounter()

console.log(loginCounter());   // 1
console.log(loginCounter());   // 2
console.log(paymentCounter()); // 1
console.log(loginCounter());   // 3
console.log(paymentCounter()); // 2



//Callbacks, function declarations, expressions, conditionals
function runTest(testName, callback, result) {

    console.log(`Testing ${testName}`)
    callback(result)
}

function testResult(result) {

    if (result) {
        console.log("Test passed")
    }
    else {
        console.log("Test failed")
    }
}

runTest("Positive Test", testResult, true)
runTest("Negative Test", testResult, false)



// Nested destructuring, optional chaining, ??, ??=, truthy/falsy
const response = {
    status: 200,
    data: {
        user: {
            id: 101,
            name: "John",
            email: "john@example.com",
            profile: {
                role: "admin",
                country: null
            }
        }
    }
};


function validateUser(response) {

    const { status, data: { user: { name, email, profile: { role, country } } } } = response

    if (status !== 200) return "API request failed"

    const phoneNum = response.data.user?.number

    return {
        status,
        data: {
            user: {
                name,
                email: email ?? "defaultEmail@yopmail.com",
                phoneNum,
                profile: {
                    role,
                    country: country ?? "Unknown"
                }
            }
        }
    }
}

validateUser(response)











// Task 5 — Test configuration and execution
// Focus: Rest, spread, default parameters, ||, ??, loops, Set
// You receive:
const config = {
    browser: "Chrome",
    retries: 0,
    timeout: null,
    headless: false
};

const testNames = [
    "Login",
    "Registration",
    "Payment",
    "Logout",
    "Login"
];




const response1 = {
    status: 200,
    data: {
        environment: "QA",
        browser: null,
        tests: [
            { id: 1, name: "Login", status: "passed", duration: 1200, retries: 0 },
            { id: 2, name: "Registration", status: "failed", duration: 2300, retries: 2 },
            { id: 3, name: "Payment", status: "passed", duration: 1800, retries: 1 },
            { id: 4, name: "Logout", status: "skipped", duration: 500, retries: 0 },
            { id: 5, name: "Profile", status: "failed", duration: 1500, retries: 1 }
        ],
        metadata: {
            executedBy: "Javid",
            executionDate: null
        }
    }
};

function analyzeExecClosure() {

    let execFunctionCount = 0;

    return function () {

        execFunctionCount++

        return execFunctionCount
    }
}

const executionCounter = analyzeExecClosure()

function analyzeExecution(response) {

    const {
        status,
        data: {
            browser,
            tests,
            metadata: { executionDate }
        }
    } = response;

    if (status !== 200) return "API request failed";

    let reportObj = {
        totalTests: 0,
        passed: 0,
        failed: 0,
        skipped: 0,
        execDuration: 0,
        avgDuration: 0,
        failedTests: [],
        totalRetries: 0,
        executionCounter: 0
    }

    let { totalTests, passed, skipped, failed, execDuration, avgDuration, failedTests, totalRetries, executionCounter } = reportObj
    reportObj.executionDate = executionDate ?? "Unknown"
    reportObj.browser = browser ?? "Chrome"

    for (const test of tests) {

        totalTests++

        if (test.status === 'skipped') { skipped++; continue }

        if (test.status === 'failed') {
            failed++
            failedTests.push(test.name)
        }

        if (test.status === 'passed') { passed++ }

        execDuration += test.duration
        totalRetries += test.retries
    }

    avgDuration = execDuration / (totalTests - skipped)

    reportObj.totalTests = totalTests
    reportObj.passed = passed
    reportObj.failed = failed
    reportObj.skipped = skipped
    reportObj.execDuration = execDuration
    reportObj.avgDuration = avgDuration
    reportObj.failedTests = failedTests
    reportObj.totalRetries = totalRetries
    reportObj.executionCounter = executionCounter()

    return reportObj
}

console.log(analyzeExecution(response1))



// sub: Closure:
function createBankAccount() {

    let balance = 1000;

    return {

        deposit: function (addfund) {
            balance += addfund

        },
        withdraw: function (withdraw) {

            if (withdraw > balance) {
                console.log("Insufficient funds")
            }
            else {
                return balance -= withdraw
            }
        },
        getBalance: function () {
            return balance
        }
    }
}

const account1 = createBankAccount();

account1.deposit(500);
account1.withdraw(200);
console.log(account1.getBalance()); // 1300

account1.withdraw(2000); // Insufficient funds
console.log(account1.getBalance()); // 1300


//sub: Closure validator factory:

function createTestValidator(minLength){

    return function(testName){
        return testName.length >= minLength
    }
}

const validateShortName = createTestValidator(5);
const validateLongName = createTestValidator(10);

console.log(validateShortName("Login"));          // true
console.log(validateShortName("API"));            // false
console.log(validateLongName("Registration"));    // true
console.log(validateLongName("Login"));           // false

// sub: CLosure with loop:

function createTestRunners() {
    const runners = [];

    for (var i = 1; i <= 3; i++) {

        function runTest() {
            return `Running test ${i}`;
        }

        runners.push(runTest);
    }

    return runners;
}

const testRunners = createTestRunners(); //creates empty [] and executes loop.
testRunners[0](); //Running test 4, because with var in loop each function iteration shares same i. loop iterates i++ until false condition that ends with 4 and pushes to runners
testRunners[1](); //Running test 4
testRunners[2](); //Running test 4

function createTestRunners() {
    const runners = [];

    for (var i = 1; i <= 3; i++) {

        function runTest() {
            return `Running test ${i}`;
        }

        runners.push(runTest);
    }

    return runners;
}

const testRunners2 = createTestRunners(); //creates empty [] and executes loop.
testRunners2[0](); //Running test 1, because with var in loop each function iteration gets own i. loop iterates i++ until 3 and pushes to runners
testRunners2[1](); //Running test 2
testRunners2[2](); //Running test 3











