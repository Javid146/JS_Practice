/*
HEADER: Higher-Order Functions (HOFs)

What is a higher-order function?
A higher-order function (HOF) is a function that does at least one of these things:
1. Accepts another function as an argument.
2. Returns another function.

What is a callback function?
A callback is a function passed as an argument to another function, so the receiving function can execute it.
So, every function that accepts a callback is a higher-order function.

Example:
function greet(name, callback) { //greet is higher-order
    console.log("Hello " + name);

    callback();
}

function sayGoodbye() {
    console.log("Goodbye!");
}

greet("Javid", sayGoodbye);

Important distinction:

greet("Javid", sayGoodbye);
We pass the function without parentheses.

greet("Javid", sayGoodbye());
Here, we execute sayGoodbye immediately and pass its print value to greet instead.

a:: A callback can receive arguments:

function executeTest(testName, callback) {
    let status = "passed";
    let duration = 250;

    callback(testName, status, duration);
}

executeTest("Login Test", function(name, result, time) {
    console.log(name);
    console.log(result);
    console.log(time);
});

Login Test
passed
250


b:: Asynchronous callbacks:
You've already studied synchronous callbacks: The callback executes immediately when JavaScript reaches callback().

Now look at this:

function first(callback) {
    console.log("A");

    setTimeout(callback, 1000);

    console.log("C");
}

function second() {
    console.log("B");
}

first(second);

A
C
B

1. first() enters the Call Stack.
2. Prints A.
3. setTimeout() schedules the callback to execute after at least 1000 ms.
4. JavaScript continues without waiting.
5. Prints C.
6. first() finishes and leaves the Call Stack.
7. After the timer expires, the callback becomes eligible to run.
8. The Event Loop allows the callback to enter the Call Stack when it is available.
9. Prints B.
Important: setTimeout() does not pause JavaScript for one second. It schedules the callback.

example 2:
console.log("1");

setTimeout(function() {
    console.log("2");
}, 0);

console.log("3");

setTimeout(function() {
    console.log("4");
}, 0);

console.log("5");

1. What is the exact output? 1 3 5 2 4 
2. Does setTimeout(..., 0) execute immediately? no
Correct. Zero milliseconds means the callback is eligible to run as soon as possible, not that it runs immediately.
3. Which executes first: the synchronous code or the scheduled callbacks? synchronous 
4. Do both callbacks follow the same order in which they were scheduled? yes

example 3:

function first() {
    console.log("A");

    setTimeout(function() {
        console.log("B");
    }, 0);

    second();

    console.log("C");
}

function second() {
    console.log("D");

    setTimeout(function() {
        console.log("E");
    }, 0);

    console.log("F");
}

first();
console.log("G");
A D F C G B E


example 4:
console.log("1");

setTimeout(function() {
    console.log("2");

    setTimeout(function() {
        console.log("3");
    }, 0);

    console.log("4");
}, 0);

console.log("5");
1 5 2 4 3
Remember: setTimeout() schedules work. It does not interrupt the function currently executing.


sub: Returning functions from functions:

function createMultiplier(multiplier) {

    return function(number) {
        return number * multiplier;
    };

}

const double = createMultiplier(2);
const triple = createMultiplier(3);
console.log(double(5));
console.log(triple(5));


function createValidator(expectedStatus) {

    return function(actualStatus) {

        if (actualStatus === expectedStatus) {
            return "TEST PASSED";
        }

        return "TEST FAILED";
    };

}

const validateLogin = createValidator(200);
const validatePayment = createValidator(201);

console.log(validateLogin(200));
console.log(validatePayment(400));
console.log(validatePayment(201));
TEST PASSED
TEST FAILED
TEST PASSED


function createTestValidator(expectedResult) {

    let attempts = 0;

    return function(actualResult) {

        attempts++;

        if (actualResult === expectedResult) {
            return `PASSED - Attempt ${attempts}`;
        }

        return `FAILED - Attempt ${attempts}`;
    };

}

const validateLogin = createTestValidator("SUCCESS");
const validatePayment = createTestValidator("APPROVED");
console.log(validateLogin("FAILED")); //FAILED - Attempt 1
console.log(validateLogin("SUCCESS")); //PASSED - Attempt 2
console.log(validatePayment("SUCCESS")); //FAILED - Attempt 1
console.log(validatePayment("APPROVED")); //PASSED - Attempt 2
console.log(validateLogin("SUCCESS"));//PASSED - Attempt 3


Answer these:
1. What is the exact output?
2. How many times is createTestValidator() executed? 2
3. How many independent attempts variables exist? 2
4. Does validateLogin store the returned function or the result of executing that function? 
It stores the returned function, not the result of executing it.
5. Is createTestValidator() a higher-order function? yes, because returns another function

sub: Functions as arguments AND return values:

function createTestRunner(testName) {

    return function(callback) {

        let status = "PASSED";
        return callback(testName, status);
    };

}

const loginTest = createTestRunner("Login");

const result = loginTest(function(name, status) {
    return `${name}: ${status}`;
});

console.log(result); //Login: PASSED

Notice the structure:
1. createTestRunner() returns a function.
2. loginTest() accepts a callback.
3. The callback receives two arguments.
4. The callback returns a string.
5. loginTest() returns that string.

function(callback) { ... } --> It is a higher-order function because it accepts another function (callback) as an argument.
function(name, status) {} --> This is the callback. It is NOT a higher-order function because it neither accepts nor returns another function. It returns a string.
Important correction: A function doesn't become higher-order simply because it is passed as an argument. The function receiving it is higher-order.


function createValidator(expectedStatus) {
    return function(actualStatus) {
        return function(callback) {
            callback(expectedStatus, actualStatus);
        };
    };
}

a:: How many functions are defined?
1. createValidator(expectedStatus) — outer function.
2. function(actualStatus) — middle function.
3. function(callback) — inner function.
callback is a parameter, not another function definition.

b:: Which functions are higher-order functions?
All 3 functions
Function	Why is it higher-order?
createValidator	Returns a function.
Middle function	Returns a function.
Inner function	Accepts a function as an argument (callback).
Remember: a function is higher-order if it accepts a function or returns a function.

c:: Is createValidator() a function factory?
Yes. It creates and returns another function.
In fact, the middle function is also a function factory because it returns the inner function.

d:: Where does the closure occur?
You're on the right track. Let's be precise.
- The middle function remembers expectedStatus.
- The inner function remembers both expectedStatus and actualStatus.

e:: Which function is the callback?
The callback is the actual function passed into the callback parameter.

const checkActual = createValidator(200);
const runCallback = checkActual(201);
runCallback(function(expected, actual) {
    console.log(expected, actual);
});

Here, function(expected, actual) {...} is the callback.


sub:: Callback Hell:

function login(callback) {
    setTimeout(function() {
        console.log("Logged in");
        callback();
    }, 1000);
}

function openDashboard(callback) {
    setTimeout(function() {
        console.log("Dashboard opened");
        callback();
    }, 1000);
}

function verifyProfile(callback) {
    setTimeout(function() {
        console.log("Profile verified");
        callback();
    }, 1000);
}

login(function() {
    openDashboard(function() {
        verifyProfile(function() {
            console.log("Test completed");
        });
    });
});

Now, why is this called callback hell? Imagine a test with 10 dependent operations.
You might end up with callbacks nested inside callbacks, inside other callbacks.

This creates several problems:
- Difficult to read.
- Difficult to debug.
- Difficult to maintain.
- Difficult to handle errors consistently.

How do developers solve callback hell? There are three common approaches:

a:: Extract callbacks into named functions
Instead of nesting anonymous functions, define separate functions and pass them as callbacks.
This improves readability, although it doesn't completely eliminate nested execution.

b:: Use Promises
Promises provide a cleaner way to handle sequential asynchronous operations using .then() and .catch().

c:: Use async/await
This makes asynchronous code look more like ordinary sequential JavaScript.
For example, the earlier login → dashboard → profile workflow can eventually look like this:
async function runTest() {
    await login();
    await openDashboard();
    await verifyProfile();
    console.log("Test completed"); }











*/