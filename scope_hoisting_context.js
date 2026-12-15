/*
HEADER Scope

sub JavaScript has three main types of scope:
1. Global scope
2. Function scope
3. Block scope

a:: global:

let name = "John";

function sayHello() {
    console.log(name);
}
sayHello(); // John
console.log(name); // John

b:: func scope:

function test() {
    let age = 30;
    console.log(age); // 30
}

test();
console.log(age); // ReferenceError

c:: block scope:
A block is code enclosed in curly braces {}.

{
    let age = 30;
    const name = "John";
    var city = "Toronto";
}

console.log(age);  // ReferenceError
console.log(name); // ReferenceError
console.log(city); // Toronto

Why?
- let is block-scoped.
- const is block-scoped.
- var is NOT block-scoped.

sub scope chain:
JavaScript searches for variables in the current scope first. If it cannot find the variable, it looks in the outer scope.
This process is called the scope chain. JavaScript looks outward, never inward. For example, outer() cannot access name because name belongs to inner().

let country = "Canada";

function outer() {
    let city = "Toronto";

    function inner() {
        let name = "John";
        console.log(name);
        console.log(city);
        console.log(country);
    }
    inner();
}
outer();

John
Toronto
Canada

HEADER Hoisting:
Hoisting means JavaScript processes declarations before executing the code in their scope.

a:: hoist with var:

1. var declaration called before execution:
console.log(age); 
var age = 30; // undefined

Why doesn't this produce a ReferenceError? Because JavaScript processes the var declaration before execution and age initializes as undefined.

Conceptually, it behaves like this:
var age;
console.log(age); // undefined
age = 30;

Notice that only the declaration is hoisted, not the assignment.

2. var inside a block (accessible outside):

{
    var age = 30;
}
console.log(age); // 30 --> Why? Because var ignores block scope.

3. var called before the block: 
console.log(age); // undefined --> Because var is hoisted to the surrounding scope (in this case, global scope).

{
    var age = 30;
}

4. var inside a function (NOT accessible outside):

function test() {
    var age = 30;
}

test();
console.log(age); // ReferenceError --> Why? Because var IS function-scoped. It cannot escape the function in which it was declared.

b:: hoist with let and const:

console.log(age);
let age = 30; // ReferenceError

let and const are also hoisted! So why do they produce a ReferenceError?
Because they remain inaccessible from the beginning of their scope until their declaration is evaluated. let and const remain as unitilialized. (var initialized as 
undefined.) This period for const and let is called the Temporal Dead Zone (TDZ). Temporal Dead Zone (TDZ):

{
    // TDZ starts

    console.log(age); // ReferenceError
    let age = 30;

    // TDZ ends
    console.log(age); // 30
}

Hoisting comparison
Declaration	            Hoisted?	Initial value	Accessible before declaration?
var	                    Yes	        undefined	    Yes
let	                    Yes	        Uninitialized	No
const	                Yes	        Uninitialized	No
Function declaration	Yes	        Function itself	Yes

Declaration	    Block-scoped?	Function-scoped?
var	            No	            Yes
let	            Yes	            Yes
const	        Yes	            Yes

The key difference between undefined and ReferenceError is:
- undefined: The variable exists, but it has no assigned value. undefined is a value in JavaScript.
- ReferenceError: error that occurs when JavaScript cannot resolve a variable reference (or when you access a let/const variable in its TDZ).

c:: hoist with func.:
Function declarations are fully hoisted. You can call the function before its declaration.

sayHello(); // Hello

function sayHello() {
    console.log("Hello!");
}

sub But function expressions behave differently:

1. func expression with var: 

sayHello(); // TypeError

var sayHello = function() {
    console.log("Hello!");
};

Conceptually:
var sayHello; // Declaration is hoisted and initialized as undefined
sayHello(); // TypeError: sayHello is not a function (because trying to call undefined (sayHello) as a function --> TypeError)

sayHello = function() {
    console.log("Hello!");
};

2. func expression with let:

sayHello(); // ReferenceError --> Why? Because let is in the TDZ and remains uninitialized when sayHello() executes. 
let starts as 'uninitialized' not as "undefined" like var

let sayHello = function() {
    console.log("Hello!");
};

Remember:
- Function declarations are fully hoisted.
- Function expressions follow the hoisting rules of the variable (var, let, const) used to store them.

HEADER Execution context:
An execution context is the environment in which JavaScript executes code. Whenever JavaScript runs code, it creates an execution context.

There are three important concepts:
1. Global Execution Context (GEC)
2. Function Execution Context (FEC)
3. Execution Context Stack (Call Stack)

sub GEC:
When JavaScript starts executing a script, it creates the Global Execution Context. 
Global Execution Context is still created even if your JavaScript file contains only functions. GEC has two main phases:

a:: Phase 1: Creation phase: JavaScript sets up variables and functions.

For example:
var name = "John";

function greet() {
    console.log("Hello");
}

During creation:
- name is initialized as undefined.
- greet is registered as a function.

1. GEC during Global variable + function:

let name = "John";

function greet() {
    console.log("Hello " + name);
}
greet();

Execution:
1. Global Execution Context is created.
2. Global variables and function declarations are registered.
3. Global code starts executing.
4. greet() is called.
5. Function Execution Context is created.
6. Function executes and finishes.
7. Function Execution Context is removed.
8. Global execution finishes.

2. Only a function declaration (declared, never called):

function greet() {
    console.log("Hello");
}

What happens?
1. Global Execution Context is created.
2. greet is registered as a function.
3. Global execution finishes.

3. Only a function declaration (declared and called):

function greet() {
    console.log("Hello");
}

greet();

Execution:
1. Global Execution Context is created.
2. greet is registered.
3. Global code starts executing.
4. greet() is called.
5. Function Execution Context is created.
6. Function executes and finishes.
7. Global execution finishes.

b:: Phase 2: Execution phase: JavaScript executes the code line by line:
- name receives "John".
- The function declaration is already available.

sub FEC:
Every time you call a function, JavaScript creates a new Function Execution Context.
let name = "John";

function greet() {
    let message = "Hello " + name;
    console.log(message);
}
greet();

Execution in above example:
1. Global execution context is created.
2. Global code starts executing. // name
3. greet() is called.
4. A new function execution context is created.
5. Function code executes.
6. Function execution context is removed when the function finishes.
7. Global execution continues.

sub Call Stack:
The Call Stack manages function execution contexts. When a function is called, its execution context is pushed onto the stack.
When it finishes, its context is popped, and execution returns to the next calling function. It follows the LIFO (Last In, First Out) principle.
Think of it as a stack of plates: you put a plate on top, and the next plate you remove is also the one on top. Example:

function first() {
    console.log("First - start");

    second();

    console.log("First - end");
}

function second() {
    console.log("Second");
}
first();

First - start
Second
First - end

Execution:
1. first() is called and pushed onto the Call Stack.
2. "First - start" is printed.
3. second() is called and pushed onto the stack.
4. "Second" is printed.
5. second() finishes and is popped from the stack.
6. Execution returns to first(), right after second() was called.
7. "First - end" is printed.
8. first() finishes and is popped.

a:: Independent function calls:

function first() {
    console.log("First");
}

function second() {
    console.log("Second");
}

first();
second();

Execution:
1. first() is pushed onto the Call Stack.
2. first() executes and is popped.
3. second() is pushed onto the Call Stack.
4. second() executes and is popped.s
Only one function is on the stack at a time. There is no overlapping stack of function calls.

b:: Nested function calls:

function first() {
    second();
}

function second() {
    third();
}

function third() {
    console.log("Hello");
}
first(); // Hello

Stack grows:
Global
Global → first()
Global → first() → second()
Global → first() → second() → third()

LIFO is more clear here:
1. third() is popped.
2. second() is popped.
3. first() is popped.

Step 1 — first() calls second() -> first() is paused while waiting for second()
Step 2 — second() calls third() -> Both first() and second() are paused.
Step 3 — Functions finish in reverse order -> 
1. third() finishes and is removed.
2. second() resumes, finishes and is removed.
3. first() resumes, finishes and is removed.

What does the Call Stack actually remember?
When a function is called, JavaScript creates a stack frame (associated with its execution context).

It keeps track of things such as:
- Which function is executing.
- Its local execution state and variables.
- Where execution should resume when the function returns.























































































*/