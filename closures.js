/*

HEADER Closures:
A closure is a function together with access to the lexical environment in which it was created. It allows a function to retain access to variables from its outer scope, 
even after that outer function has finished executing.

function createCounter() {
    let count = 0;

    return {
        increment: function() {
            count++;
            console.log(count);
        },

        decrement: function() {
            count--;
            console.log(count);
        },

        getCount: function() {
            return count;
        }
    };
}

const counter1 = createCounter(); //0
const counter2 = createCounter(); //0
counter1.increment(); //1
counter1.increment(); //2
counter1.decrement(); //1
counter2.increment(); //1
console.log(counter1.getCount()); //1
console.log(counter2.getCount()); //1

can't access count directly, because it is local var.
const counter1 = createCounter(); --> It executes createCounter(), but it does not execute increment, decrement, or getCount.
Why can increment, decrement, and getCount all access the same count variable? because they are inner function and count is in their outer func.
Can you access count directly using counter1.count? Because count is private var declared inside createCounter().
Why does counter2 not affect counter1? 
It's not just that they create different objects. Each call to createCounter() creates a completely new execution context and a new count variable.

Look at the sequence:
const counter1 = createCounter();

When JavaScript reaches this line:
1. It executes createCounter().
2. It creates count = 0.
3. It creates three functions: increment, decrement, and getCount.
4. It puts those functions into an object.
5. It returns that object and assigns it to counter1.

The returned object looks conceptually like this:
{
    increment: function() { ... },
    decrement: function() { ... },
    getCount: function() { ... }
}

Creating a function is not the same as executing it.

The functions execute only when you call them:
counter1.increment(); // Executes increment
counter1.decrement(); // Executes decrement
counter1.getCount();  // Executes getCount


sub: Private variables and controlled access:

function createUser() {
    let username = "Javid";
    let password = "12345";

    return {
        getUsername: function() {
            return username;
        },

        changePassword: function(newPassword) {
            password = newPassword;
        },

        checkPassword: function(input) {
            return password === input;
        }
    };
}

const user = createUser();

console.log(user.username); // undefined
console.log(user.password); // undefined
console.log(user.getUsername()); // Javid
user.changePassword("abc123");
console.log(user.checkPassword("abc123")); // true

sub: Closures and function factories.
A function factory is a function that creates and returns another function. This is one of the most useful practical applications of closures.

function createValidator(minLength) {

    return function(password) {
        return password.length >= minLength;
    };
}

const validatePassword8 = createValidator(8);
const validatePassword12 = createValidator(12);

console.log(validatePassword8("hello123"));      // true
console.log(validatePassword12("hello123"));     // false
console.log(validatePassword12("hello123456"));  // true

How it works?
const validatePassword8 = createValidator(8);

1. createValidator(8) executes.
2. minLength receives the value 8.
3. An inner function is created and returned.
4. That inner function retains access to minLength, even after createValidator() finishes.
5. The returned function is assigned to validatePassword8.

The important part:
return function(password) {
    return password.length >= minLength;
};

Notice that the inner function uses minLength, which belongs to the outer function. That's the closure.

sub: Closure inside loops:

a:: loop with let:

function createTestFunctions() {
    const tests = [];

    for (let i = 1; i <= 3; i++) {
        tests.push(function() {
            console.log(i);
        });
    }

    return tests;
}

const testFunctions = createTestFunctions();
testFunctions[0](); //1
testFunctions[1](); //2
testFunctions[2](); //3

Each iteration creates a new function and pushes it into the array. Remember: the functions are created during the loop but executed after the loop.
After the loop, the array contains three functions:
[
    function() { console.log(i); },
    function() { console.log(i); },
    function() { console.log(i); }
]

b:: loop with var:

function createTestFunctions() {
    const tests = [];

    for (var i = 1; i <= 3; i++) {
        tests.push(function() {
            console.log(i);
        });
    }

    return tests;
}

const testFunctions = createTestFunctions(); //This immediately executes createTestFunctions(). An empty array is created. loop executes
testFunctions[0](); //4
testFunctions[1](); //4 
testFunctions[2](); //4

with var There is one shared i variable for the entire function, not a separate variable for each iteration.
Remember: the functions are created during the loop but executed after the loop.

Why does i become 4?
The loop has three main parts:
- var i = 1 — initialize i to 1.
- i <= 3 — check whether the loop should continue.
- i++ — increment i after each iteration.

1. i = 1 → condition true → print 1 → increment to 2.
2. i = 2 → condition true → print 2 → increment to 3.
3. i = 3 → condition true → print 3 → increment to 4.
4. i = 4 → condition false → stop.
Notice step 3: the increment i++ still happens after printing 3.

sub: Closures with private variables and independent function calls:

function createCounter(startValue) {
    let count = startValue;

    return {
        increment: function() {
            count++;
            return count;
        },

        decrement: function() {
            count--;
            return count;
        },

        getCount: function() {
            return count;
        }
    };
}

const counter1 = createCounter(10); 
const counter2 = createCounter(50);
counter1.increment(); // count becomes 11
counter1.increment(); // count becomes 12
counter1.decrement(); // count becomes 11
counter1.getCount(); // 11


function createUser(name, role) {
    let loginAttempts = 0;
    let isLocked = false;

    return {
        login: function() {
            if (isLocked) {
                return `${name} is locked`;
            }

            loginAttempts++;

            if (loginAttempts >= 3) {
                isLocked = true;
                return `${name} is now locked`;
            }

            return `${name} logged in`;
        },

        getAttempts: function() {
            return loginAttempts;
        },

        getRole: function() {
            return role;
        }
    };
}

const user1 = createUser("Mike", "admin");
const user2 = createUser("John", "tester");

user1.login(); // Mike logged in
user1.login(); // Mike logged in
user2.login(); // John logged in
user1.login(); // Mike is now locked
user1.login(); // Mike is locked
user2.getAttempts(); //1
user1.getAttempts(); //3
user1.getRole(); //admin

sub: Closure + returned functions:

function createTestTracker(suiteName) {
    let passed = 0;
    let failed = 0;

    return {
        pass: function() {
            passed++;
        },

        fail: function() {
            failed++;
        },

        getSummary: function() {
            return {
                suite: suiteName,
                passed: passed,
                failed: failed,
                total: passed + failed
            };
        }
    };
}

const regression = createTestTracker("Regression");
const smoke = createTestTracker("Smoke");

regression.pass();
regression.pass();
regression.fail();
smoke.pass();
smoke.fail();
smoke.fail();
regression.getSummary(); 
output:
{
                suite: "Regression",
                passed: 2,
                failed: 1,
                total: 3
            }

smoke.getSummary();
output:

{
                suite: "Smoke",
                passed: 1,
                failed: 2,
                total: 3
            }

regression.getSummary().total; //3

sub: Closures and callbacks:

function createTestRunner(testName) {

    let attempts = 0;

    return function(callback) {

        attempts++;

        callback(testName, attempts);
    };
}

const runLoginTest = createTestRunner("Login Test");
const runPaymentTest = createTestRunner("Payment Test");

runLoginTest(function(name, attempt) {
    return `${name} - Attempt ${attempt}`;
});

runLoginTest(function(name, attempt) {
    return `${name} - Attempt ${attempt}`;
});

runPaymentTest(function(name, attempt) {
    return `${name} - Attempt ${attempt}`;
});

Questions:
1. What does createTestRunner() return? It returns a function that accepts a callback.
2. How many times has attempts been incremented for each test? //3 for runLoginTest, 2 for runPaymentTest
3. What are the values of attempts for Login Test and Payment Test? 
Login Test - Attempt 1
Login Test - Attempt 2
Payment Test - Attempt 1
4. Does the callback have access to testName directly, or does it receive it through the arguments? The returned function has access to testName through closure. 
The callback receives the value through arguments.

sub: Closures with asynchronous code (setTimeout):

a::
function createTestRunner(testName) {

    let attempts = 0;

    return function() {

        attempts++;

        setTimeout(function() {
            console.log(`${testName} - Attempt ${attempts}`);
        }, 1000);
    };
}

const runLoginTest = createTestRunner("Login Test");

runLoginTest();
runLoginTest();
runLoginTest();

3. What will the three outputs be?
Login Test - Attempt 3
Login Test - Attempt 3
Login Test - Attempt 3
1. setTimeout() schedules callbacks to execute later.
2. All three callbacks share the same attempts variable through closure.
They don't capture the value of attempts when setTimeout() is called. They access its current value when they execute.


b::
function createTestRunner(testName) {

    let attempts = 0;

    return function() {

        attempts++;

        const currentAttempt = attempts;

        setTimeout(function() {
            console.log(`${testName} - Attempt ${currentAttempt}`);
        }, 1000);
    };
}

const runLoginTest = createTestRunner("Login Test");

runLoginTest();
runLoginTest();
runLoginTest();

Each setTimeout callback closes over its own currentAttempt.
Login Test - Attempt 1
Login Test - Attempt 2
Login Test - Attempt 3






















*/