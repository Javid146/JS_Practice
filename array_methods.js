/*
HEADER: array methods:

sub: forEach():

const testStatuses = ["passed", "failed", "passed"];

testStatuses.forEach(function(status) {
    console.log(status);
});

a:: Important: forEach() can receive three arguments:
You don't have to use all three parameters. For most everyday cases, you'll only need element and sometimes index.

const testCases = ["Login", "Payment", "Logout"];

testCases.forEach(function(test, index, array) {
    console.log("Current test:", test);
    console.log("Index:", index);
    console.log("Original array:", array);
});

Current test: Login
Index: 0
Original array: ["Login", "Payment", "Logout"]

Current test: Payment
Index: 1
Original array: ["Login", "Payment", "Logout"]

Current test: Logout
Index: 2
Original array: ["Login", "Payment", "Logout"]



const tests = [
    { name: "Login", status: "passed" },
    { name: "Payment", status: "failed" },
    { name: "Logout", status: "passed" }
];

tests.forEach(function(test) {
    console.log(`${test.name}: ${test.status}`);
});
Login: passed
Payment: failed
Logout: passed

sub: map():
map() also executes a callback once for every array element.

a:: But here's the important difference:
- forEach() executes an action for each element and returns undefined.
- map() transforms each element and returns a new array containing the callback's return values.

const durations = [2, 5, 1];

const updatedDurations = durations.map(function(duration) {
    return duration * 1000;
});

console.log(updatedDurations);
console.log(durations);
[2000, 5000, 1000]
[2, 5, 1]

Notice two things:
1. map() created a new array.
2. The original array remained unchanged.

const tests = [
    { name: "Login", status: "passed", duration: 2 },
    { name: "Payment", status: "failed", duration: 5 },
    { name: "Logout", status: "passed", duration: 1 }
];

const testNames = tests.map(function(test) {
    return test.name;
});

console.log(testNames); //["Login", "Payment", "Logout"]
Here, map() takes each test object and returns only its name property. The new array contains strings instead of objects.

b:: 
const numbers = [1, 2, 3];

const result = numbers.map(function(number) {
    number * 2;
});

console.log(result); //[undefined, undefined, undefined]
Why? Because there is no return statement. The callback returns undefined on every iteration.

const numbers = [1, 2, 3];

const result = numbers.map(function(number) {
    return number * 2;
});

console.log(result); //[2, 4, 6]

c::
const tests = [
    { name: "Login", duration: 2 },
    { name: "Payment", duration: 5 },
    { name: "Logout", duration: 1 }
];

const result = tests.map(function(test, index) {
    return {
        testNumber: index + 1,
        testName: test.name,
        durationInSeconds: test.duration
    };
});

console.log(result);
console.log(tests);

output for result:

[
    {
        testNumber: 1,
        testName: "Login",
        durationInSeconds: 2
    },
    {
        testNumber: 2,
        testName: "Payment",
        durationInSeconds: 5
    },
    {
        testNumber: 3,
        testName: "Logout",
        durationInSeconds: 1
    }
]

Why do we use return here? We use return because map() needs the callback's returned value to build the new array.
How many times does the callback execute? 3 times
Does map() modify the original array? no

sub: filter():
filter() is an array method and a higher-order function.
It executes a callback for every array element and creates a new array containing only the elements that pass a condition.

Compare:
- forEach() → performs an action for each element.
- map() → transforms each element.
- filter() → selects elements that meet a condition.

const durations = [2, 5, 1, 8, 3];

const result = durations.filter(function(duration) {
    return duration > 3;
});

console.log(result); [5,8]

a:: 
const tests = [
    { name: "Login", status: "passed" },
    { name: "Payment", status: "failed" },
    { name: "Logout", status: "passed" },
    { name: "Registration", status: "failed" }
];

const failedTests = tests.filter(function(test) {
    return test.status === "failed";
});

console.log(failedTests);

[
    { name: "Payment", status: "failed" },
    { name: "Registration", status: "failed" }
]

Notice that filter() returns the complete original objects that satisfy the condition. It doesn't just return "failed".

c:: What if nothing matches?

const numbers = [1, 2, 3];

const result = numbers.filter(function(number) {
    return number > 10;
});

console.log(result); / [] -> An empty array, not undefined or null.

sub: find():
find() is an array method and a higher-order function. It searches an array and returns the first element that satisfies the callback condition.
Unlike filter(), it stops searching as soon as it finds a match.

const durations = [2, 5, 1, 8, 3];

const result = durations.find(function(duration) {
    return duration > 3;
});

console.log(result); //5

const tests = [
    { name: "Login", status: "passed" },
    { name: "Payment", status: "failed" },
    { name: "Logout", status: "failed" },
    { name: "Registration", status: "passed" }
];

const failedTest = tests.find(function(test) {
    return test.status === "failed";
});

console.log(failedTest); //{ name: "Payment", status: "failed" }

a::: What if there is no match?

const numbers = [1, 2, 3];

const result = numbers.find(function(number) {
    return number > 10;
});

console.log(result); //undefined

Remember:
- filter() with no matches → []
- find() with no matches → undefined


sub: reduce():
reduce() is an array method and a higher-order function.
It processes array elements one by one and accumulates them into a single result.

That result can be:
- A number.
- A string.
- An object.
- An array.

const durations = [2, 5, 1, 7];

const total = durations.reduce(function(accumulator, currentValue) {
    return accumulator + currentValue;
}, 0);

console.log(total); //15

a::

const tests = [
    { name: "Login", duration: 2 },
    { name: "Payment", duration: 5 },
    { name: "Logout", duration: 1 },
    { name: "Registration", duration: 7 }
];

const totalDuration = tests.reduce(function(accumulator, test) {
    return accumulator + test.duration;
}, 0);

console.log(totalDuration); //15

accumulator	Stores the accumulated result so far
currentValue	Current element being processed
The 0 at the end is the initial value of the accumulator.

Here:
- accumulator stores the running total.
- test represents the current test object.
- test.duration retrieves its execution duration.
- 0 initializes the total.


const durations = [2, 5, 1, 7];

const total = durations.reduce(function(accumulator, currentValue) {
    return accumulator + currentValue;
}, 0);

console.log(total);


const tests = [
    { name: "Login", status: "passed", duration: 2 },
    { name: "Payment", status: "failed", duration: 5 },
    { name: "Logout", status: "passed", duration: 1 },
    { name: "Registration", status: "failed", duration: 7 }
];

const totalDuration = tests.reduce(function(accumulator, test) {

    console.log("Accumulator:", accumulator);
    console.log("Current test:", test.name);

    return accumulator + test.duration;

}, 0);

console.log("Total duration:", totalDuration);

Accumulator: 0
Current test: Login

Accumulator: 2
Current test: Payment

Accumulator: 7
Current test: Logout

Accumulator: 8
Current test: Registration

Total duration: 15

Let's see how the accumulator changes:
Iteration	    Accumulator before	Current duration	Accumulator after
Login	        0	                2	                2
Payment	        2	                5	                7
Logout	        7	                1	                8
Registration    8	                7	                15

What does the accumulator contain before each iteration?
- Before Login: 0
- Before Payment: 2
- Before Logout: 7
- Before Registration: 8


const tests = [
    { name: "Login", status: "passed", duration: 2 },
    { name: "Payment", status: "failed", duration: 5 },
    { name: "Logout", status: "passed", duration: 1 },
    { name: "Registration", status: "failed", duration: 7 },
    { name: "Search", status: "passed", duration: 3 }
];


const totalDur = tests.reduce((accumulator, test) => {
return accumulator + test.duration
}, 0)

console.log(totalDur) //18


b:: What if we change the initial value?

const durations = [2, 5, 1, 7];

const total = numbers.reduce(function(accumulator, currentValue) {
    return accumulator + currentValue;
}, 10);

console.log(total); //25 -> 10 + 2 + 5 + 1 + 7 = 25

c:: What happens without return?

const numbers = [2, 5, 1];

const result = numbers.reduce(function(accumulator, number) {
    accumulator + number;
}, 0);

console.log(result); undefined

Why? The callback doesn't return anything, so its implicit return value is undefined. That becomes the accumulator after the first iteration.












*/