// rewrite this imperative code using filter and convert to declarative
const scores = [45, 60, 75, 90];

const passed = [];

for (let i = 0; i < scores.length; i++) {
    if (scores[i] >= 70) {
        passed.push(scores[i]);
    }
}

console.log(passed);

//done. now code is declarative
const passed2 = scores.filter(score => score >= 70)


function calculateResult(score, callback) {
    let result = score >= 70 ? "PASSED" : "FAILED";

    return callback(result);
}

function displayResult(status) {
    return "Test status: " + status;
}

const finalResult = calculateResult(85, displayResult);

console.log(finalResult);


/*
1. What is the exact output? //Test status: PASSED
2. What does calculateResult() return? RETURNS callback which is displayResult and returns string
3. Does displayResult() execute immediately when passed as an argument, or when callback(result) is reached? when reached
*/


//callback and closure task:
function createTestRunner(testName) {
    let attempts = 0;

    return function(callback) {
        attempts++;

        let status = attempts >= 2 ? "PASSED" : "RETRY";

        callback(testName, attempts, status);
    };
}

const loginTest = createTestRunner("Login");

function reportResult(name, attempt, status) {
    console.log(`${name} | Attempt ${attempt} | ${status}`);
}

loginTest(reportResult); //Login | Attempt 1 | RETRY
loginTest(reportResult); //Login | Attempt 2 | PASSED
loginTest(reportResult); //Login | Attempt 3 | PASSED


/*
1. What is the exact output?
2. Is createTestRunner() a higher-order function? Why? yes, because it returns another function
3. Is the returned anonymous function also a higher-order function? Why? //yes because it receives another func as argument
4. Is reportResult a callback? Why? //yes, it is an argmument in another function
*/


//Synchronous callbacks with callstack (LIFO)
//Remember: Every normal function call, including a synchronous callback, uses the Call Stack.

function first(callback) {
    console.log("A");

    callback();

    console.log("C");
}

function second() {
    console.log("B");
}

first(second);

//A B C