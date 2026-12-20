/*
HEADER: Promise:
JavaScript starts an operation, but the result might not be available immediately. 
A Promise represents the result that will become available later.

Imagine you're testing a login API. You send a request, but the server needs time to respond.
The Promise represents the pending operation while you wait for the response.

const loginPromise = new Promise((resolve, reject) => {

    let loginSuccessful = true;

    if (loginSuccessful) {
        resolve("Login successful");
    } else {
        reject("Login failed");
    }
}); // In this example, loginSuccessful is true, so the Promise becomes fulfilled.
Important: resolve and reject are functions provided by JavaScript to the Promise executor function.

sub: Three states of a Promise:
Pending: Operation is still running
The Promise hasn't completed yet.

Fulfilled: Operation completed successfully
The Promise produced a successful result.

Rejected: Operation failed
The Promise encountered an error.

sub: Does creating a Promise execute it immediately? Yes

console.log("1");

const promise = new Promise((resolve) => {
    console.log("2");
    resolve("Success");
});

console.log("3"); 1 2 3

Notice that the Promise executor does not wait for anything here.
The Promise's state becomes fulfilled immediately, but that doesn't mean its result-handling callbacks execute immediately.

console.log("Test started");

const testPromise = new Promise((resolve, reject) => {

    console.log("Executing test");

    let testPassed = true;

    if (testPassed) {
        resolve("Test passed");
    } else {
        reject("Test failed");
    }

    console.log("Test execution finished");

});

console.log("Test ended");

1. What is the complete output?

Test started
Executing test
Test execution finished
Test ended

2. What is the final state of testPromise? fulfilled
3. Does the Promise executor execute synchronously or asynchronously?
The executor executes synchronously — immediately when new Promise() is created.
That's why "Executing test" appears before "Test ended".

4. Does calling resolve("Test passed") immediately print "Test passed"?
It changes the Promise's state to fulfilled and stores "Test passed" as its fulfillment value. It doesn't print anything.

sub: .then()

const testPromise = new Promise((resolve) => {
    resolve("Test passed");
});

testPromise.then((result) => {
    console.log(result);
});
Test passed

Here:
- .then() registers a callback to handle successful fulfillment.
- result receives the value passed to resolve().
- The callback inside .then() executes asynchronously, as a microtask.
Important distinction: The Promise executor runs synchronously, but the .then() callback runs asynchronously.


console.log("1");

const promise = new Promise((resolve) => {
    console.log("2");
    resolve("Success");
});

console.log("3");

promise.then((result) => {
    console.log("4");
    console.log(result);
});

console.log("5");

1
2
3
5
4
Success

Let's break it down:
1. console.log("1") executes.
2. The Promise executor executes synchronously and prints "2".
3. resolve("Success") fulfills the Promise.
4. console.log("3") executes.
5. .then() is called. Its callback is registered, but not executed yet.
6. console.log("5") executes.
7. Synchronous code finishes. The Event Loop allows the .then() callback (a microtask) to execute.
8. It prints "4" and "Success".

Remember these three things:
Operation	                When does it happen?
Promise executor	        Synchronously
Calling .then()	            Synchronously (registers callback)
Callback inside .then()	    Asynchronously (microtask)
One important detail: Even if the Promise is already fulfilled before you call .then(), its callback still executes asynchronously.

What exactly is a microtask?
A microtask is a small piece of asynchronous work that JavaScript schedules to execute after the current synchronous code finishes.

The most important thing to remember:
- new Promise() executes its executor immediately.
- .then() registers a callback.
- The callback waits until synchronous execution finishes.

sub: queue:

JavaScript has two important types of queues for asynchronous callbacks:
1. Microtask queue
2. Task queue (also called macrotask queue)
Both queues hold callbacks that are waiting to execute. However, JavaScript gives microtasks priority.

a:: Microtask queue
When you use .then(), .catch(), or .finally(), their callbacks are scheduled as microtasks.

Example:
console.log("A");

Promise.resolve().then(() => { //Register .then() callback as a microtask
    console.log("B");
});

console.log("C"); // A C B

b:: Macrotask queue:
When you use setTimeout(), its callback is scheduled as a task (macrotask).

console.log("A");

setTimeout(() => {
    console.log("B");
}, 0);

console.log("C"); //A C B

1. Print A.
2. Schedule the setTimeout() callback as a task.
3. Print C.
4. Synchronous code finishes.
5. The task callback executes and prints B.

Notice that setTimeout(..., 0) doesn't mean execute immediately. It means the callback becomes eligible to run as soon as the timer delay has elapsed.
The important difference: microtasks have priority

Does only setTimeout() create macrotasks?
No. setTimeout() is one example of an API that schedules a task (macrotask).

Other examples include:
- setInterval() — schedules callbacks repeatedly at intervals.
- Browser events — for example, a click event handler.
- Some other browser APIs, such as message events.

c:: both task and microtask combined:

console.log("1");

setTimeout(() => {
    console.log("2 - setTimeout");
}, 0);

Promise.resolve().then(() => {
    console.log("3 - Promise");
});

console.log("4");

1
4
3 - Promise
2 - setTimeout

- setTimeout(callback, 0) — minimum delay is zero, but the callback still waits until synchronous code finishes and the task can be processed.
For example, imagine JavaScript is busy executing synchronous code for 5 seconds.
Even if your timer is set to 0 second, the callback cannot interrupt that synchronous code.


console.log("A");

Promise.resolve().then(() => {
    console.log("B");

    setTimeout(() => {
        console.log("C");
    }, 0);

    console.log("D");
});

setTimeout(() => {
    console.log("E");
}, 0);

console.log("F"); A F B D E C

1. Prints A.
2. Encounters .then() and registers its callback as a microtask. It does NOT execute it.
3. Encounters setTimeout() for E and registers it as a task.
4. Prints F.
5. Prints B.
6. Registers the setTimeout() callback for C.
7. Prints D

The key concept
Registering a callback and executing a callback are two different things.
The .then() callback was registered before the E timer, but it executed later because it was a microtask.
The E timer was registered before the C timer, so it runs first once JavaScript gets to those tasks.

console.log("A");

setTimeout(() => {
    console.log("B");
}, 0);

Promise.resolve().then(() => {
    console.log("C");

    setTimeout(() => {
        console.log("D");
    }, 0);

    Promise.resolve().then(() => {
        console.log("E");
    });

    console.log("F");
});

setTimeout(() => {
    console.log("G");
}, 0);

console.log("H");

Promise.resolve().then(() => {
    console.log("I");
});

A H C F I E B G D

Complete execution order — step by step
1. A prints.
2. Timer B is registered.
3. First Promise callback (C, F, and scheduling D and E) is registered as a microtask.
4. Timer G is registered.
5. H prints.
6. Second Promise callback (I) is registered as a microtask.
7. Synchronous execution finishes.
8. First Promise callback executes.
9. C prints.
10. Timer D is registered.
11. Another Promise microtask (E) is registered.
12. F prints.
13. Second Promise callback executes.
14. I prints.
15. The newly registered Promise microtask executes.
16. E prints.
17. Microtask queue is empty.
18. First timer callback executes.
19. B prints.
20. Second timer callback executes.
21. G prints.
22. Third timer callback executes.
23. D prints.

c:: macroTask with different timer:

console.log("A");

setTimeout(() => {
    console.log("B");
}, 3);

Promise.resolve().then(() => {
    console.log("C");
});

setTimeout(() => {
    console.log("D");
}, 0);

Promise.resolve().then(() => {
    console.log("E");
});

console.log("F");

A
F
C
E
D
B

This is the expected order based on the timer delays.
- A, F — synchronous code.
- C, E — microtasks, FIFO.
- D, B — timer tasks, with the 0 ms timer expected before the 3 ms timer.
One important distinction: setTimeout(3) means the callback becomes eligible after at least 3 ms, not exactly 3 ms. 
So timer execution order isn't universally guaranteed just by comparing delays, although this is the expected result here.

HEADER: Promise methods: then(), catch(), finally()

sub: catch()
.catch() registers a callback that executes when a Promise is rejected.

const loginPromise = new Promise((resolve, reject) => {

    let loginSuccessful = false;

    if (loginSuccessful) {
        resolve("Login successful");
    } else {
        reject("Login failed");
    }

});

loginPromise.catch((error) => {
    console.log(error);
});
Login failed

How does it execute?
Step 1. JavaScript creates the Promise.
Step 2. The executor runs synchronously.
Step 3. loginSuccessful is false, so reject("Login failed") rejects the Promise.
Step 4. .catch() registers a callback to handle the rejection.
Step 5. The .catch() callback executes asynchronously as a microtask.
Step 6. error receives "Login failed" and console.log(error) prints it.
Important: Just like .then(), calling .catch() registers a callback. It doesn't execute that callback immediately.
Important: .catch() doesn't prevent a Promise from being rejected. It handles the rejection and lets you decide what to do with the error.

a:: What happens if the Promise is fulfilled?
const loginPromise = new Promise((resolve, reject) => {
    resolve("Login successful");
});

loginPromise.catch((error) => {
    console.log(error);
});

console.log("Test finished");
Output: Test finished


console.log("Test started");

const testPromise = new Promise((resolve, reject) => {

    console.log("Executing test");

    let testPassed = false;

    if (testPassed) {
        resolve("Test passed");
    } else {
        reject("Test failed");
    }

    console.log("Test execution finished");

});

testPromise.catch((error) => {
    console.log(error);
});

console.log("Test ended");

Test started
Executing test
Test execution finished
Test ended
Test failed

Let's follow the execution order:
1. Test started — synchronous.
2. Promise executor starts and prints Executing test — synchronous.
3. testPassed is false, so reject("Test failed") rejects the Promise.
4. Test execution finished — synchronous. Calling reject() doesn't stop the executor.
5. .catch() registers its rejection handler.
6. Test ended — synchronous.
7. Synchronous execution finishes.
8. .catch() callback executes as a microtask and prints Test failed.

If testPassed were changed to true, would .catch() execute? Why or why not? 
When testPassed is true, resolve("Test passed") fulfills the Promise.
.catch() is registered. But its callback does not execute because there is no rejection.

sub: finally()
.finally() registers a callback that executes regardless of whether the Promise is fulfilled or rejected.

const testPromise = new Promise((resolve, reject) => {

    let testPassed = true;

    if (testPassed) {
        resolve("Test passed");
    } else {
        reject("Test failed");
    }
});

testPromise
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error);
    })
    .finally(() => {
        console.log("Test execution completed");
    });

Output when testPassed = true:
Test passed
Test execution completed

Output when testPassed = false:
Test failed
Test execution completed

a:: Does .finally() receive the result or error? Normally, no.

Look at this example:
Promise.resolve("Login successful")
    .finally((value) => {
        console.log(value);
    });


The console.log(value) prints: undefined
Because .finally() is designed to execute cleanup code, not to handle the Promise's result or error.
Unlike .then() and .catch(), .finally() does not automatically receive the fulfillment value or rejection reason as an argument.

Promise.resolve("Login successful")
    .then((result) => {
        console.log(result);
    }); //Login successful

    Promise.reject("Login failed")
    .catch((error) => {
        console.log(error);
    }); //Login failed

    Promise.resolve("Login successful")
    .finally((value) => {
        console.log(value);
    }); //undefined


sub: Promise chaining:
Promise chaining means connecting multiple .then() calls so that one asynchronous operation can pass its result to the next operation.

Promise.resolve(200)
.then((statusCode) => {
    console.log(statusCode);
    return statusCode === 200;
})
.then((testPassed) => {
    console.log(testPassed);
});
 
200
true

- statusCode receives 200.
- console.log(statusCode) prints 200.
- statusCode === 200 evaluates to true.
- return passes true to the next .then() through the Promise chain.
- next then() receives true and prints true

2. Important rule: return passes a value to the next .then()

a:: with return:

Promise.resolve(100)
    .then((result) => {
        return result + 50;
    })
    .then((result) => {
        console.log(result);
    }); //150

b:: without return:

Promise.resolve(100)
    .then((result) => {
        result + 50;
    })
    .then((result) => {
        console.log(result);
    }); //undefined -> In JavaScript, a function without an explicit return returns undefined.


Promise.resolve(10)

    .then((number) => {
        console.log(number);
        return number * 2;
    })

    .then((number) => {
        console.log(number);
        return number + 5;
    })

    .then((number) => {
        console.log('third');
        console.log(number);
    })
    
    .then((number) => {
        console.log(number);
    });    
10
20
third
25
undefined
undefined because .then() where 'third' is does not return the value.



sub: Returning a Promise inside .then()

So far, you've learned that returning a regular value from .then() passes that value to the next .then().

Promise.resolve(10)
    .then((number) => {
        return number * 2;
    })
    .then((number) => {
        console.log(number);
    });

a:: then() returning macrotask (setTimeout)
But what happens if the first .then() returns another Promise instead of a regular value?
Example 1: Returning another Promise

Promise.resolve(10)

    .then((number) => {
        console.log("First:", number);

        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(number * 2);
            }, 2000);
        });
    })

    .then((number) => {
        console.log("Second:", number);
    });

First: 10
// Approximately 2 seconds later:
Second: 20

Important rule:
When you return a Promise inside .then(), JavaScript waits for that Promise to settle before passing its fulfillment value to the next .then().
This is called Promise adoption.

console.log("A");

Promise.resolve(10)
    .then((number) => {
        console.log("B");

        return new Promise((resolve) => {
            setTimeout(() => {
                console.log("C");
                resolve(number * 2);
            }, 1000);
        });
    })
    .then((number) => {
        console.log("D:", number);
    });

console.log("E");

Output:
A
E
B
// Approximately 1 second later:
C
D: 20

Execution order
1. A prints synchronously.
2. The first .then() callback is registered as a microtask.
3. E prints synchronously.
4. Synchronous execution finishes.
5. The first .then() executes and prints B.
6. It returns a new pending Promise.
7. setTimeout() schedules a macrotask.
8. Approximately one second later, the timer callback executes.
9. C prints.
10. resolve(20) fulfills the returned Promise.
11. The next .then() callback becomes eligible as a microtask.
12. D: 20 prints.

The important distinction
- setTimeout() callback → macrotask.
- .then() callback → microtask.
- The second .then() cannot execute until the Promise returned by the first .then() settles.
One clarification: JavaScript doesn't block or pause while waiting. Other synchronous code, microtasks, and tasks can execute while that Promise is pending.
So yes, even though the returned Promise depends on a macrotask (setTimeout), the next .then() executes after it fulfills, as a microtask.

b:: then() returning microtask (another then()):
2. What if the returned Promise depends on another microtask?

console.log("A");

Promise.resolve(10)
    .then((number) => {
        console.log("B");

        return Promise.resolve().then(() => {
            console.log("C");
            return number * 2;
        });
    })
    .then((number) => {
        console.log("D:", number);
    });

console.log("E");

A
E
B
C
D: 20

Execution explanation
1. A prints.
2. First .then() is registered as a microtask.
3. E prints.
4. First .then() executes and prints B.
5. It returns another Promise, which is initially pending.
6. The inner .then() callback is scheduled as a microtask.
7. Inner callback executes and prints C.
8. It returns 20, fulfilling its Promise.
9. The outer returned Promise adopts that fulfillment.
10. The next .then() receives 20 and prints D: 20.

In both cases, the next .then() waits for the returned Promise to settle.

The key concept: Promise chaining doesn't care whether the returned Promise depends on a timer, another Promise, or an API request. 
The next .then() receives its fulfillment value only after that Promise settles.

c:: macrotask and independent promise chains:

console.log("1");

//first chain
Promise.resolve(5)
    .then((number) => {                             //1st registered then
        console.log("2");

        return Promise.resolve().then(() => {       //3rd registered then
            console.log("3");
            return number + 5;
        });
    })
    .then((number) => {                             //4th registered then
        console.log("4:", number);
    });

//second independent chain -> not waiting for the return of first chain
Promise.resolve().then(() => {                      //2nd registered then
    console.log("5");
});

console.log("6");

1
6
2
5
3
4: 10

Important lesson
Microtasks execute in FIFO order (first in, first out).
When the first .then() schedules another microtask, that new microtask goes behind the microtasks already waiting in the queue.
That's why 5 prints before 3.

sub: Topic 2: Promise error propagation

You already know that .catch() handles rejected Promises. But there's another important concept:
An error inside a .then() callback automatically rejects the Promise returned by that .then().

a:: 1. Throwing an error inside .then()

Promise.resolve("Login successful")

    .then((result) => {
        console.log(result);

        throw new Error("Login verification failed");
    })

    .then((result) => {
        console.log("Second:", result);
    })

    .catch((error) => {
        console.log("Error:", error.message);
    });

    Output:
Login successful
Error: Login verification failed

Notice that Second: never prints.

Why?
1. The first .then() receives "Login successful".
2. It prints the value.
3. throw new Error() throws an error.
4. The Promise returned by the first .then() becomes rejected.
5. The second .then() is skipped because it handles fulfillment, not rejection.
6. .catch() receives the error and handles it.

b:: 2. Error propagation through multiple .then() calls
An error can skip several .then() callbacks until JavaScript finds a .catch().

Promise.resolve(100)

    .then((number) => {
        console.log("First:", number);
        return number + 50;
    })

    .then((number) => {
        console.log("Second:", number);
        throw new Error("API test failed");
    })

    .then((number) => {
        console.log("Third:", number);
        return number * 2;
    })

    .catch((error) => {
        console.log("Caught:", error.message);
    })

    .then(() => {
        console.log("Final step");
    });

First: 100
Second: 150
Caught: API test failed
Final step

Why does Final step execute?
Because .catch() handles the rejection. When its callback completes normally without returning a rejected Promise or throwing another error, 
the Promise returned by .catch() becomes fulfilled with undefined. Therefore, the next .then() executes.

catch() can return value too:

Promise.reject(new Error("API failed"))

    .catch((error) => {
        console.log("Caught:", error.message);
        return 100;
    })

    .then((result) => {
        console.log("Result:", result);
    });

Caught: API failed
Result: 100


Example 2: Returning another Promise

Promise.reject("API failed")

    .catch((error) => {
        console.log(error);

        return Promise.resolve("Fallback successful");
    })

    .then((result) => {
        console.log(result);
    });

API failed
Fallback successful

c:: error thrown in catch()

Promise.reject(new Error("First error"))

    .catch((error) => {
        console.log("First catch:", error.message);

        throw new Error("Second error");
    })

    .then(() => {
        console.log("This will be skipped");
    })

    .catch((error) => {
        console.log("Second catch:", error.message);
    })

    .then(() => {
        console.log("Chain continues");
    });

First catch: First error
Second catch: Second error
Chain continues

Remember:
- .catch() returns a value → chain becomes fulfilled.
- .catch() throws an error → chain becomes rejected.
- .catch() returns a rejected Promise → chain becomes rejected.
You can have multiple .catch() handlers in one Promise chain, each handling a rejection that reaches it.

HEADER: Promise methods: .all(), .allSettled(), .race(), .any()

a:: 1. Promise.all()
Promise.all() accepts an array (or another iterable) of Promises and returns a new Promise. It waits until all Promises fulfill.
If all fulfill, you receive an array of their results in the same order as the input Promises, not necessarily the order in which they finish.

const loginTest = Promise.resolve("Login passed");

const paymentTest = Promise.resolve("Payment passed");

const logoutTest = Promise.resolve("Logout passed");

Promise.all([loginTest, paymentTest, logoutTest])
    .then((results) => {
        console.log(results);
    });

[
  "Login passed",
  "Payment passed",
  "Logout passed"
]

sub: What if one Promise is rejected?

a:: combined promise:

const loginTest = Promise.resolve("Login passed");

const paymentTest = Promise.reject("Payment failed");

const logoutTest = Promise.resolve("Logout passed");

Promise.all([loginTest, paymentTest, logoutTest])
    .then((results) => {
        console.log(results);
    })
    .catch((error) => {
        console.log("Error:", error);
    });

Error: Payment failed

Promise.all() rejects as soon as one of its input Promises rejects. It doesn't wait for the other Promises to finish before rejecting.
Important: This doesn't cancel the other Promises. They may continue executing. The result order follows the input array, not completion order.

b:: individual promises:

const test1 = new Promise((resolve) => {
    setTimeout(() => {
        console.log("Login test finished");
        resolve("Login passed");
    }, 3000);
});

const test2 = new Promise((resolve, reject) => {
    setTimeout(() => {
        console.log("Payment test failed");
        reject("Payment failed");
    }, 1000);
});

const test3 = new Promise((resolve) => {
    setTimeout(() => {
        console.log("Logout test finished");
        resolve("Logout passed");
    }, 2000);
});

Promise.all([test1, test2, test3])
    .then((results) => {
        console.log("All passed:", results);
    })
    .catch((error) => {
        console.log("Promise.all error:", error);
    });

order goes times way because of timing. Pay attention that each promise is independent of others. Hence, after 1 fails others still executre
Payment test failed
Promise.all error: Payment failed
Logout test finished
Login test finished

Important: A Promise can settle only once. This rule applies to all Promises.
Once a Promise is settled:
- Fulfilled → cannot become rejected or pending.
- Rejected → cannot become fulfilled or pending.

const test1 = new Promise((resolve) => {
    setTimeout(() => {
        console.log("Test 1 finished");
        resolve("Login passed");
    }, 2000);
});

const test2 = new Promise((resolve) => {
    setTimeout(() => {
        console.log("Test 2 finished");
        resolve("Payment passed");
    }, 1000);
});

const test3 = new Promise((resolve) => {
    setTimeout(() => {
        console.log("Test 3 finished");
        resolve("Logout passed");
    }, 1500);
});

Promise.all([test1, test2, test3])
    .then((results) => {
        console.log("All tests completed");
        console.log(results);
    });

// Test 2 finished
// Test 3 finished
// Test 1 finished
// All tests completed
// [
//   "Login passed",
//   "Payment passed",
//   "Logout passed"
// ]

b:: 2. Promise.allSettled()
Promise.allSettled() waits until all input Promises have settled, regardless of whether they fulfilled or rejected.
Unlike Promise.all(), one rejection does not cause the combined Promise to reject.

const loginTest = Promise.resolve("Login passed");

const paymentTest = Promise.reject("Payment failed");

const logoutTest = Promise.resolve("Logout passed");

Promise.allSettled([loginTest, paymentTest, logoutTest])
    .then((results) => {
        console.log(results);
    });

[
    { status: "fulfilled", value: "Login passed" },
    { status: "rejected", reason: "Payment failed" },
    { status: "fulfilled", value: "Logout passed" }
]

Main difference:                    Promise.all()               vs        Promise.allSettled()
Waits for all to finish?	        No, rejects early if one rejects	  Yes
One Promise rejects	                Combined Promise rejects	          Combined Promise still fulfills
Returns results of all Promises?	Only if all fulfill	                  Yes
Result format	                    Array of values	                      Array of status objects


const test1 = Promise.resolve("Login passed");

const test2 = Promise.reject("Payment failed");

Promise.allSettled([test1, test2])
    .then((results) => {
        console.log(results);
    });

[
    {
        status: "fulfilled",
        value: "Login passed"
    },
    {
        status: "rejected",
        reason: "Payment failed"
    }
]

Key distinction: Promise.allSettled() returns an array of objects, not an array of the original Promise values.
Important: .value and .reason are not Promise methods. They are properties of the result objects returned by Promise.allSettled().


const test5 = Promise.resolve("Login passed");

const test6 = Promise.reject("Payment failed");

const test7 = Promise.resolve("Logout passed");

Promise.allSettled([test5, test6, test7])
    .then((results) => {
        results.forEach((result, index) => {
            console.log(`Test ${index + 1}:`, result.status);
            console.log(result.status === "fulfilled" ? result.value : result.reason); //if fulfilled/resolved show resolved value, if rejected show rejection reason
        });
    });

console.log("Tests started");

// Tests started
// Test 1: fulfilled
// Login passed
// Test 2: rejected
// Payment failed
// Test 3: fulfilled
// Logout passed

c:: 3. Promise.race()
Promise.race() takes multiple Promises and settles as soon as the first Promise settles, whether fulfilled or rejected.
Unlike Promise.all(), it doesn't wait for every Promise to finish.

Example 1: First Promise fulfills:

const test1 = new Promise((resolve) => {
    setTimeout(() => {
        console.log("Test 1 finished");
        resolve("Login passed");
    }, 2000);
});

const test2 = new Promise((resolve) => {
    setTimeout(() => {
        console.log("Test 2 finished");
        resolve("Payment passed");
    }, 1000);
});

const test3 = new Promise((resolve) => {
    setTimeout(() => {
        console.log("Test 3 finished");
        resolve("Logout passed");
    }, 3000);
});

Promise.race([test1, test2, test3])
    .then((result) => {
        console.log("Race result:", result);
    });

Test 2 finished
Race result: Payment passed
Test 1 finished
Test 3 finished


Why?
1. Test 2 finishes first (approximately 1 second).
2. Its Promise fulfills with "Payment passed".
3. Promise.race() fulfills with that value.
4. The .then() callback executes.
5. Test 1 and Test 3 continue running.


Example 2: First Promise rejects

const test1 = new Promise((resolve) => {
    setTimeout(() => {
        console.log("Login finished");
        resolve("Login passed");
    }, 2000);
});

const test2 = new Promise((resolve, reject) => {
    setTimeout(() => {
        console.log("Payment failed");
        reject("Payment failed");
    }, 1000);
});

Promise.race([test1, test2])
    .then((result) => {
        console.log("Race result:", result);
    })
    .catch((error) => {
        console.log("Race error:", error);
    });

Payment failed
Race error: Payment failed
Login finished

d:: .any()
What does Promise.any() do?
Promise.any() fulfills as soon as the first Promise fulfills.

Unlike Promise.race(), it ignores rejected Promises while waiting for a successful one.
- First Promise fulfills → Promise.any() fulfills.
- First Promise rejects → it keeps waiting.
- All Promises reject → Promise.any() rejects with an AggregateError.

2. Example: One Promise rejects, another fulfills

const test1 = new Promise((resolve, reject) => {
    setTimeout(() => {
        console.log("Login failed");
        reject("Login failed");
    }, 1000);
});

const test2 = new Promise((resolve) => {
    setTimeout(() => {
        console.log("Payment passed");
        resolve("Payment passed");
    }, 2000);
});

const test3 = new Promise((resolve) => {
    setTimeout(() => {
        console.log("Logout passed");
        resolve("Logout passed");
    }, 3000);
});

Promise.any([test1, test2, test3])
    .then((result) => {
        console.log("Result:", result);
    })
    .catch((error) => {
        console.log("Error:", error);
    });

console.log("Tests started");

Tests started
Login failed
Payment passed
Result: Payment passed
Logout passed

Notice:
1. Login rejects after 1 second. Promise.any() ignores this rejection and keeps waiting.
2. Payment fulfills after 2 seconds. Promise.any() fulfills with "Payment passed".
3. Logout finishes after 3 seconds, but it cannot change the already fulfilled result.

Think of Promise.any() as a coordinator:
- It doesn't forward every individual rejection to your .catch().
- It waits for the first successful Promise.
- Only if all input Promises reject does it reject itself, with an AggregateError.

3. What if ALL Promises reject?
Then Promise.any() rejects with an AggregateError. You can access the individual rejection reasons through: error.errors

Promise.any([
    Promise.reject("Login failed"),
    Promise.reject("Payment failed"),
    Promise.reject("Logout failed")
])
.catch((error) => {
    console.log(error.errors);
});

[
    "Login failed",
    "Payment failed",
    "Logout failed"
]
























*/