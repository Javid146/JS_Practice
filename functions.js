/*
HEADER function:

function addNumbers(a, b) {
    return a + b;
}
console.log(addNumbers(10, 20)); 

function greet() {
    console.log("Hello!");
}

a:: Parameters vs. arguments

function greet(name) {
    console.log("Hello " + name);
}
greet("Javid");

name is a parameter. "Javid" is an argument.

b:: Return values vs. console.log()

function add(a, b) {
    console.log(a + b);
}
let result = add(10, 20);
console.log(result);

30
undefined

Because console.log() only displays something in the console. It does not send that value back to the caller.

function add(a, b) {
    return a + b;
}
let result = add(10, 20);
console.log(result); // 30. Now the function gives its result back to the caller.

c:: return stops function execution

function test() {
    console.log("First");
    return 100;
    console.log("Second");
}
test(); // First


sub Default parameters

a:: What happens if you call a function without providing all its arguments?

function greet(name) {
    return `Hello, ${name}`;
}
console.log(greet("Javid")); // Hello, Javid
console.log(greet());        // Hello, undefined

You can prevent this using default parameters. The default value is used when the argument is omitted or explicitly passed as undefined.

function greet(name = "Guest") {
    return `Hello, ${name}`;
}
console.log(greet("Javid")); // Hello, Javid
console.log(greet());        // Hello, Guest

Important: Passing null does not trigger the default.

function greet(name = "Guest") {
    return `Hello, ${name}`;
}
console.log(greet(undefined)); // Hello, Guest
console.log(greet(null));      // Hello, null

b:: Multipe default vals:

function calculateTotal(price = 10, quantity = 1) {
    return price * quantity;
}
console.log(calculateTotal());      // 10
console.log(calculateTotal(20, 3)); // 60

sub Rest params (...):
a:: What if you don't know how many arguments will be passed to your function?

function addNumbers(...numbers) {
    console.log(numbers);
}
addNumbers(10, 20, 30, 40); // [10, 20, 30, 40]

function addNumbers(...numbers) {
    let total = 0;

    for (const number of numbers) {
        total += number;
    }
    return total;
}
console.log(addNumbers(10, 20));         // 30
console.log(addNumbers(10, 20, 30, 40)); // 100

b:: Rest parameters with regular parameters:

function calculateTotal(discount, ...prices) {
    let total = 0;

    for (const price of prices) {
        total += price;
    }
    return total - discount;
}
console.log(calculateTotal(10, 20, 30, 40)); // 80

sub Function expressions

So far, we've used function declarations:

function greet() {
    console.log("Hello");
}

a:: But JavaScript also allows you to assign a function to a variable.

const greet = function() { // anonymous func. expression
    console.log("Hello");
};
greet();

b:: You can also name a function expression:

const greet = function sayHello() { // named func. expression
    console.log("Hello");
};
greet(); // Hello

sub Arrow func.
Arrow functions are a shorter way to write functions.

Traditional:
function add(a, b) {
    return a + b;
}

Arrow function equivalent of above:
const add = (a, b) => { return a + b} //explicit return

When the function contains only one expression, you can omit the curly braces and return. This is called an implicit return.
const add = (a,b) => a + b // implicit return

// No parameters: parentheses required
const greet = () => "Hello";

// Multiple statements: curly braces and explicit return
const calculate = (a, b) => {
    const result = a + b;
    return result * 2;
};

sub Callback func.
A callback is simply a function passed as an argument to another function.

function greet(name, callback) {
    console.log(`Hello, ${name}`);
    callback();
}

function sayGoodbye() {
    console.log("Goodbye!");
}
greet("Javid", sayGoodbye);

Hello, Javid
Goodbye!

a:: Callback using an arrow function:

const numbers = [10, 20, 30];
numbers.forEach(number => {
    console.log(number);
});

Playwright example: 

test("Login test", async ({ page }) => {
    await page.goto("https://example.com");
    await page.getByLabel("Username").fill("Javid");
});

Here async ({ page }) => {} is an arrow function passed as an argument to test(). That's a callback function.

sub Function scope and local vs. global variables

a:: global var:
A variable declared outside a function is generally accessible inside that function.

const name = "Javid";

function greet() {
    console.log(name);
}
greet(); // Javid

b:: local var:
A variable declared inside a function is only accessible within that function and its nested scopes.

function greet() {
    const name = "Javid";
    console.log(name); // Javid
}
greet();
console.log(name); // ReferenceError

sub Closure:
A closure happens when an inner function remembers and can access variables from its outer function, even after the outer function has finished executing.

function outerFunction() {
    let counter = 0;

    function innerFunction() {
        counter++;
        console.log(counter);
    }
    return innerFunction;
}

const myCounter = outerFunction();
myCounter(); // 1
myCounter(); // 2
myCounter(); // 3

Closures are useful for:
- Maintaining private state.
- Creating counters.
- Preserving data between function calls.
- Creating reusable functions.

sub hoisting:
Hoisting refers to JavaScript's behavior of processing declarations before executing the code.

a:: function declaration:
greet();

function greet() {
    console.log("Hello!");
}
Output: Hello!

Why does this work? Because function declarations are hoisted with their implementation, so you can call them before their position in the source code.
But it fails for function expressions.

b:: hoisted function expression with const:
This produces a ReferenceError for function expression and arrow function. Because const variables cannot be accessed before initialization:

greet();

const greet = function() {
    console.log("Hello!"); // ReferenceError
};

c:: hoisted function expression with var:
var declarations are hoisted and initialized with undefined.

console.log(calculateDiscount);                         // undefined 
var calculateDiscount = function(total, discount) {
    return total - (total * discount / 100);
};

console.log(calculateDiscount(600, 10));                // TypeError --> because calculateDiscount is undefined and can't do undefined(600, 10)
var calculateDiscount = function(total, discount) {
    return total - (total * discount / 100);
};

d:: hoisted function expression as arrow func.:

greet();

const greet = () => {
    console.log("Hello!"); // ReferenceError
};

sub Regular and arrow function difference:

a:: hoisting issue
arrow function will throw RefernceError for hoisting, because arrow func is declared with const and const can't be called before it is declared. Example is above.

b:: 'this'
arrow function inherits this, but regular function owns it:
Regular function: Has its own this, determined by how the function is called.

Example 1:
const person = {
    name: "Javid",

    greet: function() {
        console.log(this.name);
    }
};
person.greet(); // Javid

Here, this refers to person because the function is called using person.greet().

Example 2:
const person1 = { name: "Javid" };
const person2 = { name: "John" };

function greet() {
    console.log(this.name);
}

person1.greet = greet;
person2.greet = greet;
person1.greet(); // Javid
person2.greet(); // John

You're assigning the same function (greet) to a property of each object (person1, person2). Now both objects have a greet property referencing the same function.
Arrow function: Does not have its own this. It inherits this from the surrounding scope.

Example 1:
const person = {
    name: "Javid",

    greet: () => {
        console.log(this.name);
    }
};
person.greet(); // 'this' is undefined

To make it work rely on object name instead of this:
const person = {
    name: "Javid",

    greet: () => {
        console.log(person.name);  // person. used instead of 'this.'
    }
};
person.greet(); // Javid

Example 2:
Arrow function inheriting this:
const person = {
    name: "Javid",

    greet: function() {
        const sayHello = () => {
            console.log(this.name);
        };

        sayHello();
    }
};
person.greet(); // Javid

person.greet() is called.
The regular function gets its own this, which refers to person.
Inside it, we create an arrow function called sayHello.
The arrow function inherits this from the surrounding regular function.
Therefore, this.name is "Javid".

c:: arrow func. can't have Constructor - regular func. can:

sub Functions as methods: A function inside an object is commonly called a method.

Regular function:

function Person(name) {
    this.name = name;
}
const user = new Person("Javid");
console.log(user.name); // Javid

What does new do?
1. Creates a new empty user object. 
2. Makes 'this' refer to that new object.
3. Executes the constructor function.
4. Returns the new object (unless the function explicitly returns another object).

Arrow function fails because arrow functions cannot be constructors:
const Person = (name) => {
    this.name = name;
};
const user = new Person("Javid"); // TypeError

a:: 
const user = {
    name: "Javid",

    greet: function() {
        console.log(`Hello, ${this.name}`);
    }
};
user.greet(); // Hello, Javid

b:: 
shorter version:

const user = {
    name: "Javid",

    greet() {
        console.log(`Hello, ${this.name}`);
    }
};
user.greet();

HEADER Async functions (introduction):
An async function always returns a Promise.

a::
async function getData() {
    return "Hello";
}
console.log(getData()); // Promise {<fulfilled>: "Hello"}

The result is a Promise, not the plain string "Hello". To retrieve the resolved value:

async function getData() {
    return "Hello";
}

getData().then(result => {
    console.log(result); // Hello
});

b:: Or use await inside another async function:
async declares an asynchronous function.
await waits for a Promise to settle before continuing.

async function main() {
    const result = await getData();
    console.log(result); // Hello
}
main();
















*/