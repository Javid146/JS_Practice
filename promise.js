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

b:: Task queue:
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


HEADER: Promise methods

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















*/