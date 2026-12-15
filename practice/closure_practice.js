function createTestSuite(suiteName, environment) {

    let passed = 0;
    let failed = 0;
    let totalDuration = 0;

    return {

        recordResult: function(status, duration, callback) {

            if (status === "passed") {
                passed++;
            }

            if (status === "failed") {
                failed++;
            }

            totalDuration += duration;

            callback(suiteName, status);
        },

        getReport: function() {
            return {
                suite: suiteName,
                environment: environment,
                passed: passed,
                failed: failed,
                total: passed + failed,
                duration: totalDuration
            };
        }
    };
}

const regression = createTestSuite("Regression", "QA");
const smoke = createTestSuite("Smoke", "Staging");

regression.recordResult("passed", 10, function(name, status) {
    return `${name}: ${status}`;
});

regression.recordResult("failed", 20, function(name, status) {
    return `${name}: ${status}`;
});

smoke.recordResult("passed", 5, function(name, status) {
    return `${name}: ${status}`;
});

regression.recordResult("passed", 15, function(name, status) {
    return `${name}: ${status}`;
});

/*
// 1. How many independent closures are created? // There are 2 independent closure environments, one for each call to createTestSuite() and 4 returned function instances.
// 2. What does regression.recordResult() return? // object with 2 closures: recordResult and getReport
// 5. Does environment change between calls? regression is in qa, smoke is in stg
// 6. If you save const report = regression.getReport() and then record another test, does the existing report update? // no
*/



function createTestRunners(testNames) {

    const runners = [];

    for (var i = 0; i < testNames.length; i++) {

        let attempts = 0;

        runners.push(function(callback) {

            attempts++;

            setTimeout(function() {

                callback(testNames[i], attempts);

            }, 1000);

        });
    }

    return runners;
}

const testNames = ["Login", "Payment", "Registration"];
const runners = createTestRunners(testNames);


runners[0](function(name, attempt) {
    console.log(`${name} - Attempt ${attempt}`);
});

runners[1](function(name, attempt) {
    console.log(`${name} - Attempt ${attempt}`);
});

runners[2](function(name, attempt) {
    console.log(`${name} - Attempt ${attempt}`);
});

runners[0](function(name, attempt) {
    console.log(`${name} - Attempt ${attempt}`);
});

runners[0](function(name, attempt) {
    console.log(`${name} - Attempt ${attempt}`);
});

runners[0](function(name, attempt) {
    console.log(`${name} - Attempt ${attempt}`);
});

/*
1. How many functions are stored in runners? // 3
2. How many independent attempts variables exist? // 3
3. What is the final value of i after the loop? // 3: testNames length is 3, loop runs until failure condition which is 3
4. What will the four outputs be?

Because attempts is declared with let inside the loop, every iteration gets its own attempts.
runners[0](callback); // attempts: 0 → 1
runners[1](callback); // attempts: 0 → 1
runners[2](callback); // attempts: 0 → 1
runners[0](callback); // attempts: 1 → 2

Because you used var, there is only one shared i. The loop finishes before the setTimeout callbacks execute.

Let's trace it:
Loop iteration	i	Test name
1	0	Login
2	1	Payment
3	2	Registration
Loop stops at 3	No matching element
After the loop, i is 3.

Your setTimeout callbacks execute later and read: testNames[i]
Which is effectively: testNames[3]

That returns undefined. Put them together
With var i and let attempts
Callback	testNames[i]	attempts
1	undefined	1
2	undefined	1
3	undefined	1
4	undefined	2
Output:
undefined - Attempt 1
undefined - Attempt 1
undefined - Attempt 1
undefined - Attempt 2

5. Why might the test names behave differently from the attempt counters?
6. How would changing var i to let i affect the result? //with let each function pushed to array would have their own independent i.
Login - Attempt 1
Payment - Attempt 1
Registration - Attempt 1
Login - Attempt 2

The important lesson
You have two different closure behaviors happening simultaneously:
- let attempts: each runner retains its own independent counter.
- var i: all runners share the same loop variable.

The key concept: A closure remembers its own variables between function calls. Calling the same runner again does not reset attempts to zero. It continues from the previous value.
*/



function createRetryManager(testName, maxRetries) {

    let attempts = 0;
    let passed = false;

    return {

        execute: function(callback) {

            if (passed) {
                return "Test already passed";
            }

            attempts++;

            setTimeout(function() {

                if (attempts >= 3) {
                    passed = true;
                }

                callback({
                    name: testName,
                    attempt: attempts,
                    passed: passed
                });

            }, 1000);
        },

        getStatus: function() {
            return {
                test: testName,
                attempts: attempts,
                passed: passed,
                maxRetries: maxRetries
            };
        }
    };
}

const loginTest = createRetryManager("Login", 3);
const paymentTest = createRetryManager("Payment", 3);

loginTest.execute(function(result) {
    console.log(result);
});  // undefined, because execute() returns immediately, but setTimeout callback runs later.

loginTest.execute(function(result) {
    console.log(result);
});  // undefined, because execute() returns immediately, but setTimeout callback runs later.

paymentTest.execute(function(result) {
    console.log(result);
});  // undefined, because execute() returns immediately, but setTimeout callback runs later.
  
loginTest.execute(function(result) {
    console.log(result);
});  // undefined, because execute() returns immediately, but setTimeout callback runs later.

/*
1. How many independent closures exist? // 2 independent closure for each loginTest and paymentTest
2. What are the values of attempts immediately after these four calls? //3 for loginTest, 1 for paymentTest
3. What are the values of passed immediately after these four calls? //true for loginTest, false for paymentTest
4. What will the four callbacks print after approximately one second?
5. What does loginTest.getStatus() return after the callbacks execute?
{
                test: "Login",
                attempts: 3,
                passed: true,
                maxRetries: 3
            };
6. What happens if you call loginTest.execute() again after that? // "Test already passed"
7. Is there a bug in the asynchronous implementation? Yes. because of setTimeout attempts are not considered separately. after a sec of wait all login.execute() called simulatenously and result is always 3.

Even if you call loginTest.execute() 100 times immediately, all 100 calls will return undefined, provided passed is initially false.
undefined
undefined
undefined
... (100 times)

But if you set timeout after third call:
// First attempt
loginTest.execute(callback);

// Second attempt
loginTest.execute(callback);

// Third attempt
loginTest.execute(callback);

// Wait until the previous timeout callbacks finish
setTimeout(function() {

    // Fourth attempt
    const result = loginTest.execute(function(result) {
        console.log(result);
    });

    console.log("Return value:", result);

}, 1500);

Output of the fourth call: Test already passed
*/