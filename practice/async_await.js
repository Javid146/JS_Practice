async function test() {

    console.log("A");

    const result = await Promise.resolve(100);

    console.log("B");

    console.log(result);
}

console.log("C");

test();

console.log("D");


//C A D B 100


async function loginTest() {

    console.log("Login started");

    try {
        const result = await Promise.resolve("Login passed");

        console.log("Result:", result);

    } catch (error) {
        console.log("Error:", error);
    }

    console.log("Login finished");
}

console.log("Test suite started");

loginTest();

console.log("Test suite continues");

// Test suite started
// Login started
// Test suite continues
//Result: Login passed
//Login finished


async function paymentTest() {

    console.log("Payment started");

    try {
        const result = await Promise.reject("Payment failed");

        console.log("Result:", result);

    } catch (error) {
        console.log("Error:", error);

        return "Handled";
    }

    console.log("Payment finished");
}

console.log("Test suite started");

const result = paymentTest();

console.log("Test suite continues");

result.then((value) => {
    console.log("Final:", value);
});

/*
Test suite started
Payment started
Test suite continues
Error: Payment failed
Final: Handled
*/


async function testLogin() {

    console.log("A");

    try {
        const result = await Promise.reject("Login failed");

        console.log("B:", result);

    } catch (error) {
        console.log("C:", error);

        return "Login handled";
    }

    console.log("D");
}

async function runTests() {

    console.log("E");

    const result = await testLogin();

    console.log("F:", result);
}

console.log("G");

runTests();

console.log("H");

/*
G
 E
  A
   H
    C: Login failed
      F: Login handled
*/


async function loginTest() {

    console.log("A");

    try {
        const result = await Promise.resolve("Login passed");

        console.log("B:", result);

        await Promise.reject("Profile failed");

        console.log("C");

    } catch (error) {
        console.log("D:", error);

        return "Login flow handled";
    }

    console.log("E");
}

async function runTests() {

    console.log("F");

    const result = await loginTest();

    console.log("G:", result);

    return "Suite completed";
}

console.log("H");

const finalResult = runTests();

finalResult.then((result) => {
    console.log("I:", result);
});

console.log("J");

/*
H F A J
 B: Login passed 
D: Profile failed 
G: Login flow handled
 I: Suite completed
*/