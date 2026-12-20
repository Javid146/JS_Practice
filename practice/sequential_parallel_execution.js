console.log("A");

async function loginTest() {
    console.log("B");

    await Promise.resolve();  //1ST MICRO

    console.log("C");

    await new Promise(resolve => setTimeout(resolve, 2000)); //2ND MACRO

    console.log("D");
}

async function paymentTest() {
    console.log("E");

    await Promise.resolve(); //2ND MICRO

    console.log("F");

    await new Promise(resolve => setTimeout(resolve, 1000)); //3RD MACRO

    console.log("G");
}

loginTest();

paymentTest();

Promise.resolve().then(() => { //3RD MICRO
    console.log("H");
});

setTimeout(() => {  //1ST MACTO
    console.log("I");
}, 0);

console.log("J");

/*
1	A	Synchronous
2	B	loginTest() starts
3	E	paymentTest() starts
4	J	Outside both async functions
5	C	Login's first await resumes
6	F	Payment's first await resumes
7	H	Promise .then() microtask
8	I	Zero-delay timer
9	G	Payment timer finishes after 1 second
10	D	Login timer finishes after 2 seconds

with tine change from 0 to 5000 macrotask order would change. now order of log for last 3 would be G D I. all three are macrotasks.
they execute descending way depending on their times

Remember: timers are macrotasks, and Promise/await continuations are microtasks. Microtasks are processed before the next timer task.
*/

console.log("A");

async function loginTest() {
    console.log("B");
    await new Promise(resolve => setTimeout(resolve, 2000));
    console.log("C");
}

async function paymentTest() {
    console.log("D");
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log("E");
}

async function logoutTest() {
    console.log("F");
    await new Promise(resolve => setTimeout(resolve, 3000));
    console.log("G");
}

async function runTests() {
    await loginTest();
    const payment = paymentTest();
    const logout = logoutTest();
    console.log("H");
    await payment;
    console.log("I");
    await logout;
    console.log("J");
}

runTests();
console.log("K");
/*
A
B
K
C //HAS TO FINISH FIRST BECAUSE THERE IS await:     await loginTest();
D
F
H
E
I
G
J
*/


async function runTests() {

    console.log("A");
    await new Promise(resolve => setTimeout(resolve, 2000));
    console.log("B: Login setup completed");

    const results = await Promise.all([

        new Promise(resolve => {
            setTimeout(() => resolve("Payment passed"), 3000);
        }),

        new Promise(resolve => {
            setTimeout(() => resolve("Profile passed"), 1000);
        })
    ]);

    console.log("C:", results);
    await new Promise(resolve => setTimeout(resolve, 2000));
    console.log("D: Logout completed");
}

runTests();
console.log("E");

// - First: sequential 2-second setup.
// - Second: two parallel operations (3 seconds and 1 second).
// - Third: sequential 2-second logout.
// Total: approximately 7 seconds.

// A 
// E 
// B: Login setup completed
// C: ['Payment passed','Profile passed']
// D: Logout completed

