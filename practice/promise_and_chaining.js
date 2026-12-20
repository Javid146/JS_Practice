Promise.resolve(100)

    .then((result) => {
        console.log("First:", result);
        return result + 50;
    })

    .then((result) => {
        console.log("Second:", result);
        result * 2;
    })

    .then((result) => {
        console.log("Third:", result);
        return 500;
    })

    .then((result) => {
        console.log("Fourth:", result);
    });

    /*
    First: 100
    Second: 150
    Third: undefined
    Fourth: 500
    */


console.log("Test started");

Promise.resolve(5)

    .then((number) => {
        console.log("First:", number);

        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(number + 10);
            }, 1000);
        });
    })

    .then((number) => {
        console.log("Second:", number);
        return number * 2;
    })

    .then((number) => {
        console.log("Third:", number);
    });

console.log("Test ended");

// 1. What prints before the one-second delay?
// 2. What is the value received by the second .then()?
// 3. What is the value received by the third .then()?
// 4. Why doesn't the second .then() execute immediately after the first one?


console.log("1");

Promise.resolve(5)

    .then((number) => {
        console.log("2");

        return Promise.resolve().then(() => {
            console.log("3");
            return number + 5;
        });
    })

    .then((number) => {
        console.log("4:", number);
    });

Promise.resolve().then(() => {
    console.log("5");
});

console.log("6");

// 1
// 6
// 2
// 5
// 3
// 4: 10

//error propogation
Promise.resolve(10)

    .then((number) => {
        console.log("First:", number);
        return number * 2;
    })

    .then((number) => {
        console.log("Second:", number);
        throw new Error("Test failed");
    })

    .then((number) => {
        console.log("Third:", number);
        return number + 5;
    })

    .catch((error) => {
        console.log("Error:", error.message);
        return 100;
    })

    .then((number) => {
        console.log("Fourth:", number);
    });

    // First: 10
    // Second: 20
    // Error: Test failed
    // Fourth: 100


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


//promise.allSettled()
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


//.race()
const test11 = new Promise((resolve) => {
    setTimeout(() => {
        console.log("Login finished");
        resolve("Login passed");
    }, 1000);
});

const test22 = new Promise((resolve, reject) => {
    setTimeout(() => {
        console.log("Payment failed");
        reject("Payment failed");
    }, 3000);
});

Promise.race([test11, test22])
    .then((result) => {
        console.log("Race result:", result);
    })
    .catch((error) => {
        console.log("Race error:", error);
    });

// Login finished 
// Race result: Login passed 
// Payment failed


const test0 = new Promise((resolve) => {
    setTimeout(() => {
        console.log("Test 1 finished");
        resolve("Login passed");
    }, 2000);
});

const test02 = new Promise((resolve, reject) => {
    setTimeout(() => {
        console.log("Test 2 failed");
        reject("Payment failed");
    }, 1000);
});

const test03 = new Promise((resolve) => {
    setTimeout(() => {
        console.log("Test 3 finished");
        resolve("Logout passed");
    }, 500);
});

Promise.race([test0, test02, test03])
    .then((result) => {
        console.log("Result:", result);
    })
    .catch((error) => {
        console.log("Error:", error);
    });

console.log("Tests started");

// Tests started
// Test 3 finished
// Result: Logout passed
// Test 2 failed
// Test 1 finished

const test111 = new Promise((resolve, reject) => {
    setTimeout(() => {
        console.log("Test 1 failed");
        reject("Login failed");
    }, 500);
});

const test21 = new Promise((resolve, reject) => {
    setTimeout(() => {
        console.log("Test 2 failed");
        reject("Payment failed");
    }, 1000);
});

const test32 = new Promise((resolve) => {
    setTimeout(() => {
        console.log("Test 3 passed");
        resolve("Logout passed");
    }, 1500);
});

Promise.any([test111, test21, test32])
    .then((result) => {
        console.log("Result:", result);
    })
    .catch((error) => {
        console.log("Error:", error.errors);
    });

console.log("Tests started");