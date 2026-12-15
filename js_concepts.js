/*

1. HEADER ARRAYS.

const fruits = ["apple", "banana", "orange", "apple"];
console.log(fruits[0]); // apple
console.log(fruits[2]); // orange
console.log(fruits.length); // 4

const numbers = [10, 20, 30];

sub Add elements
numbers.push(40);       // Add to the end
numbers.unshift(5);     // Add to the beginning

sub Remove elements
numbers.pop();          // Remove from the end
pop() can only remove the last element of an array. It doesn't let you choose which element to remove. Also, pop() doesn't accept an index as an argument.
const testNames = ["Login", "Registration", "Payment", "Logout"];
testNames.pop(2);
console.log(testNames);
["Login", "Registration", "Payment"] // Even though you passed 2, JavaScript ignored it and removed "Logout" because it was the last element.

numbers.shift();        // Remove from the beginning

sub Access elements: numbers[0];

sub Find an element's index
numbers.indexOf(20); // 1
console.log(numbers.indexOf(100)); // -1. If the element is not found, indexOf returns -1.

sub Check if an element exists
numbers.includes(30); // true

sub Extract a portion
numbers.slice(0, 2);

sub Modify the original array
array.splice(startIndex, deleteCount, item1, item2, ...);
a:: delete a single element:
numbers.splice(1, 1);
const numbers = [10, 20, 30];
console.log(numbers); // [10, 30]

const paymentIndex = testNames.indexOf("Payment");

if (paymentIndex !== -1) {  // if paymentIndex exists. when index is not there it returns -1
    testNames.splice(paymentIndex, 1);
}

b:: replace a single element:
const numbers = [10, 20, 30];
numbers.splice(1, 1, 99); // [10, 99, 30]
c:: delete multiple elements:
const numbers = [10, 20, 30, 40, 50, 60];
numbers.splice(1, 3);
console.log(numbers); // [10, 50, 60]. It starts at index 1 and deletes 3 elements: 20, 30, and 40.
d:: replace multiple elements:
const numbers = [10, 20, 30, 40, 50, 60];
numbers.splice(1, 3, 99);
console.log(numbers); // [10, 99, 50, 60]. It starts at index 1, deletes 3 elements (20, 30, and 40), and inserts 99 in their place.
e:: replace 1 element with multiple elements:
const numbers = [10, 20, 30, 40];
numbers.splice(1, 1, 100, 200, 300);
console.log(numbers); // [10, 100, 200, 300, 30, 40]. It starts at index 1, deletes 1 element (20), and inserts 100, 200, and 300 in its place.
f:: delete all elements from a specific index to the end of the array:
const numbers = [10, 20, 30, 40, 50];
numbers.splice(2);
console.log(numbers); // [10, 20]. It starts at index 2 and deletes all elements from that index to the end of the array.
g:: insert elements without deleting any:
const numbers = [10, 20, 30];
numbers.splice(1, 0, 15, 17, 18);
console.log(numbers); // [10, 15, 17, 18, 20, 30]. It starts at index 1, deletes 0 elements, and inserts 15, 17, and 18 at that position.

sub array.entries():
Object.entries() — gets an object's key-value pairs. Array.prototype.entries() — gets an array's index-value pairs.

const tools = ["Selenium", "Playwright", "Cypress"];
console.log([...tools.entries()]);

[
  [0, "Selenium"],
  [1, "Playwright"],
  [2, "Cypress"]
]

const tools = ["Selenium", "Playwright", "Cypress"];
console.log(...tools.entries()); // [ 0, 'Selenium' ] [ 1, 'Playwright' ] [ 2, 'Cypress' ]



for (const [index, tool] of tools.entries()) {
  console.log(index, tool);
}

0 Selenium
1 Playwright
2 Cypress

sub JS arrays can hold elements of different types, including numbers, strings, booleans, objects, and even other arrays.
const values = [10, "John", true, { id: 1 }];
const employees = [ [1, "John", "QA"], [2, "Sarah", "Development"] ];


2. HEADER OBJECTS.

const employee = {
    id: 101,
    name: "John",
    department: "QA",
    salary: 90000,
    active: true
};

console.log(employee.name);
console.log(employee["department"]);
employee.salary = 95000;
employee.location = "Vancouver";

In JavaScript, an object is commonly used to represent an entity because it groups all information about that thing into one structure.
employee is entity.

const employee = {
    id: 101,
    name: "John",
    department: "QA"
};

sub Object Methods:
Object.keys(employee); // ["id", "name", "department"]
Object.values(employee); // [101, "John", "QA"]
Object.entries(employee); // [["id", 101], ["name", "John"], ["department", "QA"]]

sub Checking Object Properties:
Object.hasOwn(employee, "name"); // true
sub Checking Object Properties 2:
console.log("name" in employee) // true



3. HEADER MAP.

const employeeMap = new Map();
employeeMap.set("name", "John");
employeeMap.set("department", "QA");
employeeMap.set(101, "Employee ID");

console.log(employeeMap.get("name")); // John
console.log(employeeMap.has(101));    // true
console.log(employeeMap.size);       // 3
employeeMap.delete(101); // true
employeeMap.delete(101); // false -> if the key does not exist, delete() returns false.

sub 
a:: Map can use an object as a key.

const user = { id: 1 }; //user is an object
const userMap = new Map();
userMap.set(user, "John"); //user is the key, "John" is the value
console.log(userMap.get(user)); // John is map value
console.log(user.id);           // 1 is object (user) property
console.log(userMap):
Map(1) { //1 is map size. shows entries
  { id: 1 } => 'John'
}

b:: You can also store objects as Map values:

const employees = new Map();
employees.set(101, {
    name: "John",
    department: "QA"
});

console.log("Employee details:", employees.get(101));
console.log("Name:", employees.get(101).name);
console.log("Department:", employees.get(101).department);

Employee details: { name: 'John', department: 'QA' }
Name: John
Department: QA

Feature	        Object	                            Map
Keys	        Strings and Symbols	                Any data type
Size property	No direct size	                    .size
Iteration	    Not directly iterable	            Directly iterable
Key order	    Defined property ordering rules	    Insertion order
Typical use	    Representing entities	            Dynamic key-value storage

sub object Key order -> Defined property ordering rules
const data = {
    30: "Mike",
    10: "John",
    20: "Sarah",
    name: "David"
};

console.log(Object.keys(data)); // ["30", "10", "20", "name"]
Notice that numeric keys are sorted numerically, not by insertion order. But map keys maintain the order in which they were added.

sub Map Iteration:
1. using for...of loop:

a:: iterate key and value:
const employees = new Map();
employees.set(101, { name: "John", department: "QA" });
employees.set(102, { name: "Sarah", department: "Dev" });
employees.set(103, { name: "Mike", department: "Support" });

for (const [id, employee] of employees) {
    console.log(id);
    console.log(employee.name);
    console.log(employee.department);
}

b:: iterate only keys:
for (const id of employees.keys()) {
    console.log(id); // 101, 102, 103
}

c. iterate only values:
for (const employee of employees.values()) {
    console.log(employee.name); // John, Sarah, Mike
    console.log(employee.department); // QA, Dev, Support
}

2. using forEach method:
Important: The forEach() callback arguments are in this order: (value, key), not (key, value).

employees.forEach((employee, id) => {
    console.log(id, employee.name);
});
101 John
102 Sarah
103 Mike


HEADER SET.

A Set stores unique values. Duplicates are automatically ignored.

const numbers = new Set();
numbers.add(10);
numbers.add(20);
numbers.add(30);
numbers.add(10);

console.log(numbers.size); // 3
console.log(numbers.has(20)); // true
numbers.delete(30); // true
numbers.delete(30); // false -> if the value does not exist, delete() returns false.

sub You can also initialize a Set from an array:
const numbers = [10, 20, 20, 30, 30, 40];
const uniqueNumbers = new Set(numbers);
console.log([...uniqueNumbers]);  // [10, 20, 30, 40]

or vice versa, you can convert a Set back to an array using the spread operator:
const numbers = new Set([10, 20, 30, 40]);
const array = [...numbers];
console.log(array);



HEADER String.
Strings can use single quotes, double quotes, or backticks. Template literals use backticks.
sub Unlike Java, JavaScript does not have a separate char primitive type. A single character is also a string.
const letter = "A";
console.log(typeof letter); // string

sub template literal:
const name = "John";
const age = 30;
console.log(`My name is ${name} and I am ${age} years old.`);

const price = 100;
const quantity = 3;
console.log(`Total: ${price * quantity}`); // Total: 300

const age = 20;
console.log(`You are ${age >= 18 ? "an adult" : "a minor"}.`); // You are an adult.

sub Multiline strings:
Template literals allow multiline strings naturally:
const message = `Hello John,

Welcome to our application.

Your account has been created successfully.`;
console.log(message);

Otherwise, you can use escape characters for multiline strings:
const message = "Hello John,\n\nWelcome to our application.\n\nYour account has been created successfully.";

Else you get syntaxError: Invalid or unexpected token if you try to break a string across multiple lines without using escape characters or template literals.
const word = "I

like

this guy

again";  ---> SyntaxError: Invalid or unexpected token

sub escape characters:
const message = "He said, \"Hello!\"";          // ""
console.log(message); // He said, "Hello!"
const message = "He said, \'Hello!\'";          // ''
console.log(message); // He said, 'Hello!'
const message = "He said, \t Hello!";           // tab
console.log(message); // He said, 	 Hello!"
const message = "He said, \nHello!";            // new line
console.log(message); // He said,
                      Hello!

sub String methods:
Method/property	        Purpose	                            Example                                         Java
.length	                Returns string length	            text.length
.toUpperCase()	        Converts to uppercase	            text.toUpperCase()
.toLowerCase()	        Converts to lowercase	            text.toLowerCase()
.includes()	            Checks whether text exists	        text.includes("Script")                         text.contains("Java")
.startsWith()	        Checks beginning	                text.startsWith("Java") 
.endsWith()	            Checks ending	                    text.endsWith("Automation")
.indexOf()	            Returns first matching index	    text.indexOf("Script")
.replace()	            Replaces first matching occurrence	text.replace("JavaScript", "TypeScript")        text.replace("Java", "Python")
.replaceAll()           Replaces all matching occurrences	text.replaceAll("Java", "Python")               text.replaceAll("Java", "Python")
.trim()	                Removes whitespace from both ends	text.trim()
.split()	            Splits string into an array	        text.split(" ")                             	text.substring(0, 5)
.slice()	            Extracts part of a string	        text.slice(0, 10)

One useful difference: JavaScript slice() supports negative indexes.
const text = "JavaScript";
console.log(text.slice(-6)); // Script

const text = "I like Java! Java is great. Java is powerful.";
console.log(text.replaceAll("Java", "JavaScript")); // I like JavaScript. JavaScript is great. JavaScript is powerful.

const text = "I like Java! Java is great. Java is powerful.";
console.log(text.replaceAll("Python", "JavaScript")); // I like Java! Java is great. Java is powerful. // executes but nothing changes

sub String immutability:
In JavaScript, strings are immutable, meaning that once a string is created, it cannot be changed. Any operation that appears to modify a string actually creates a new string.
let name = "John";
name[0] = "M";
console.log(name); // Output: John. The original string remains unchanged.
console.log(typeof name[0]); // Output: string. The first character of the string is still a string, not a char type, because JavaScript does not have a separate char type.



HEADER DESTRUCTURING.
Destructuring is a convenient way of extracting values from arrays or properties from objects into distinct variables.

sub 1. Object Destructuring:

a::Without destructuring:

const user = {
    name: "John",
    age: 30,
    country: "Canada"
};

const name = user.name;
const age = user.age;
console.log(name); // John
console.log(age);  // 30

With destructuring: The variable names must match the object property names.

const user = {
    name: "John",
    age: 30,
    country: "Canada"
};

const { name, age } = user;
console.log(name); // John
console.log(age);  // 30

b:: What if you want a different variable name?

const { name: userName } = user;
console.log(userName); // John

c:: detructuring null property:
const employee = {
    manager: { name: "Javid" }
};
employee.department.manager = { name: "David" }; // name property value changed
employee.department.manager = "David"

d:: detructuring null property with nullish coalescing:
const employee = {
    manager: { name: "null" }
};
employee.manager ??= { name: "David" }; // ??= Assigns new name object to manager only if the current manager value is null or undefined.

difference of ?? and ??= :
- ?? → If the value is null or undefined, use the fallback. It does not modify the original object or variable by itself.
- ??= → If the variable or property is null or undefined, assign the fallback to it.

const user = { email: null };

// ?? 
const email = user.email ?? "default@example.com";
console.log(email);      // default@example.com
console.log(user.email); // null

// ??=
user.email ??= "default@example.com";
console.log(user.email); // default@example.com

e:: detructuring null property with direct assignment:
const employee = {
    manager: { name: "null" }
};
employee.manager = { name: "David" }; // Assigns new name object to manager directly.

sub 2. Array Destructuring:

const colors = ["red", "green", "blue"];
const [first, second, third] = colors;
console.log(first);  // red
console.log(second); // green
console.log(third);  // blue

You can also skip elements:
const numbers = [10, 20, 30];
const [first, , third] = numbers;
console.log(first); // 10
console.log(third); // 30

const response = {
    status: 200,
    data: {
        username: "javid",
        role: "admin"
    }
};

const { status, data } = response;
const { username, role } = data;
console.log(status);   // 200
console.log(username); // javid
console.log(role);     // admin

sub 3. Nested Destructuring:

a:: Extract properties from objects inside other objects.

const user = {
    name: "John",
    address: {
        city: "Toronto",
        country: "Canada"
    }
};

const {
    name,
    address: { city, country }
} = user;

console.log(name);    // John
console.log(city);    // Toronto
console.log(country); // Canada

b:: 
JavaScript doesn't require you to destructure every property. The destructuring pattern does not have to include every property in the original object.
It only needs to follow the correct path to the properties you want to extract.

const response = {
    status: 200,
    data: {
        user: {
            id: 101,
            name: "John",
            role: undefined
        }
    }
};

const {
    data: {
        user: {
            role = "guest"
        }
    }
} = response;

console.log(role); // guest. The role property is undefined, so the default value "guest" is used.

const response = {
    status: 200,
    data: {}
};

const {
    data: {
        user: {
            role = "guest"
        }
    }
} = response;

console.log(role); // TypeError: This throws a TypeError because data.user is undefined, and JavaScript cannot extract role from undefined.

sub Destructuring in loops:

const users = [
    { name: "John", role: "admin" },
    { name: "Alex", role: "user" },
    { name: "Mike", role: "manager" }
];

for (const { name, role } of users) {
    console.log(name, role);
}

sub Default values:

a:: You can provide a fallback value if a property or array element is undefined. undefined means:
- The property does not exist in the object. // let user = {};
- The property exists but has not been assigned a value. // let name;
- The property exists but has been explicitly assigned the value undefined. // let name = undefined;

What if the variable itself doesn't exist? console.log(username); --> ReferenceError

const user = {
    name: "John"
};

const { name, age = 25 } = user;
console.log(name); // John
console.log(age);  // 25

Defaults apply when the value is undefined, not when it is null.
const user = {
    age: null
};

const { age = 25 } = user;
console.log(age); // null

sub Rest with destructuring:

a:: Object example:
const user = {
    name: "John",
    age: 30,
    country: "Canada",
    role: "admin"
};

const { name, ...otherDetails } = user;
console.log(name);         // John
console.log(otherDetails); // { age: 30, country: "Canada", role: "admin" }

b:: Array example:
const numbers = [10, 20, 30, 40];
const [first, ...remaining] = numbers;
console.log(first);     // 10
console.log(remaining); // [20, 30, 40]

sub Destructuring in function parameters:

a:: Without destructuring:

const user = {
    name: "John",
    age: 30,
};

function displayUser(user) {
    console.log(user.name);
    console.log(user.age);
}

With destructuring:

function displayUser({ name, age }) {
    console.log(name);
    console.log(age);
}
displayUser(user);

b:: default values in function parameters:

const user = {
    name: "John"
};

function displayUser({ name, age = 25 }) {
    console.log(name);
    console.log(age);
}

displayUser(user); // John 25

c:: Array destructuring in function parameters:

function displayNumbers([first, second, third]) {
    console.log(first);
    console.log(second);
    console.log(third);
}

displayNumbers([10, 20, 30]); // 10 20 30

sub Destructuring declaration vs Destructuring assignment:

a:: Declaration: You declare variables and extract values in the same statement:

const user = {
    name: "Javid",
    age: 30
};

const { name, age } = user; // const declares new variables. { name, age } extracts properties from user.
console.log(name); // Javid
console.log(age);  // 30

b:: Assignment: You declare variables separately, then assign values through destructuring.

const user = {
    name: "Javid",
    age: 30
};

let name; // declare variables separately
let age; // declare variables separately

({ name, age } = user); // assign values through destructuring
Why the parentheses? Because JavaScript interprets the curly braces as a block statement, not an object literal. The parentheses force it to treat the curly braces as an expression.

HEADER 2. Spread operator:
Spread means expand or unpack values.

a:: Copying an array:
const original = [1, 2, 3];
const copy = [...original];
console.log(copy); // [1, 2, 3]

b:: Merging arrays:
const first = [1, 2, 3];
const second = [4, 5, 6];
const combined = [...first, ...second];
console.log(combined); // [1, 2, 3, 4, 5, 6]

c:: Copy and update an object:
const user = {
    name: "John",
    age: 30,
    role: "user"
};

const updatedUser = {
    ...user,
    role: "admin"
};

console.log(updatedUser);
{
    name: "John",
    age: 30,
    role: "admin"
}

const commonSettings = {
    viewport: { width: 1920, height: 1080 },
    ignoreHTTPSErrors: true
};

const context = await browser.newContext({
    ...commonSettings,
    storageState: "auth.json"
});

d::1. shallow copy:
1. A new outer object is created.
2. Primitive properties are copied independently.
3. Nested objects are not duplicated. Their references are copied.
4. Therefore, modifying a nested object through the copy also affects the original.

const original = {
    browser: "Chrome",
    settings: {
        headless: true
    }
};

const copy = { ...original };

// Independent top-level property
copy.browser = "Firefox";

// Shared nested object
copy.settings.headless = false;

console.log(original.browser);             // Chrome
console.log(original.settings.headless);  // false

One important distinction: Replacing the nested object is different from modifying it.
copy.settings = { headless: false }; // This doesn't affect original.settings.

d:: 2. Deep copy:
Creates a copy of the object, including its nested objects. Changes to the copied object's nested properties won't affect the original.

const original = {
    browser: "Chrome",
    settings: {
        headless: true
    }
};

const copy = structuredClone(original);

copy.settings.headless = false;

console.log(original.settings.headless); // true
console.log(copy.settings.headless);     // false

e:: Spreading strings:
const letters = [..."Javid"];
console.log(letters); // ["J", "a", "v", "i", "d"]

f:: Spreading into function arguments:
const numbers = [10, 20, 30];
console.log(Math.max(...numbers)); // 30

HEADER 3. Rest operator:
Rest means collect the remaining values into an array or object.

a:: Rest with arrays:

const numbers = [10, 20, 30, 40, 50];
const [first, second, ...remaining] = numbers;
console.log(first);     // 10
console.log(second);    // 20
console.log(remaining); // [30, 40, 50]
The first two values go into separate variables. The rest are collected into remaining.

b:: Rest with objects:

Example 1:

const user = {
    name: "John",
    age: 30,
    country: "Canada",
    role: "admin"
};

const { name, ...otherDetails } = user;
console.log(name);         // John
console.log(otherDetails); // { age: 30, country: "Canada", role: "admin" }

Example 2:

const test = {
  name: "Login",
  passed: false
};

const { name, ...details } = test;

So the result is equivalent to:

const name = "Login";
const details = {
  passed: false
};
console.log(name);           // Login
console.log(details);        // { passed: false }
console.log(details.passed); // false

c:: Rest with functions:
A function or array or object can have only one rest parameter, and it must be last. 

function sum(...numbers) {
    return numbers.reduce((total, number) => total + number, 0);
}
console.log(sum(10, 20));       // 30
console.log(sum(10, 20, 30));   // 60
console.log(sum(1, 2, 3, 4));   // 10

Invalid:
function test(...first, ...second) {}

sub
Spread expands values, while rest collects them. The same syntax (...) is used for both, but the context determines whether it acts as spread or rest.

a::
const a = [1, 2];
const b = [...a, 3]; // [1, 2, 3]

b::
const numbers = [10, 20, 30];

function test(a, b, c) {
    console.log(a);
    console.log(b);
    console.log(c);
}

test(...numbers); // a = 10, b = 20, c = 30 --> array is expanded into separate values.

c:: Spread: Spread can be used multiple times.
const arr1 = [1, 2];
const arr2 = [3, 4];
const arr3 = [5, 6];
const combined = [...arr1, ...arr2, ...arr3];
console.log(combined); // [1, 2, 3, 4, 5, 6]

Rest:
a::
const [first, ...others] = [1, 2, 3];
// first = 1
// others = [2, 3]

b::
function test(...numbers) {
    console.log(numbers);
}

test(10, 20, 30); // [10, 20, 30] --> separate values are collected into an array called numbers.

c:: using rest and spread together:
- Spread turns numbers array into sum(10, 20, 30).
- Rest collects those arguments into args = [10, 20, 30].
- reduce() adds them together. -> reduce() accumulates total value on top of initial value 0, and returns the final total. 

const numbers = [10, 20, 30];

function sum(...args) {                                             // ...args is rest because it collects all arguments into an array called args
    return args.reduce((total, number) => total + number, 0);
}

console.log(sum(...numbers)); // 60                                // ...numbers is spread because it expands the numbers array into separate values.

Also, initial value can be any value (string, higher digit etc.), not just 0. For example, you can use an empty string for string concatenation or an empty object for merging objects.
Example: const words = ["Hello", "World"];
const sentence = words.reduce((accumulator, word) => accumulator + " " + word, "");
console.log(sentence.trim()); // "Hello World"



sub Optional chaining (?.):
Optional chaining allows you to safely access nested properties of an object without having to check if each level exists. If any part of the chain is null or undefined, it short-circuits and returns undefined instead of throwing an error.
example:
a:: Nested object access:

const user = {
    name: "John",
    address: {
        city: "Toronto",
        country: "Canada"
    }
};      

without optional chaining:
const city = user.address.fullAddress; // TypeError, because fullAddress does not exist on address.
with optional chaining:
const city = user.address?.fullAddress;  // fullAddress is undefined, but no error is thrown.
const city = user.address?.city; // Accessing nested properties safely. If address is undefined, city will be undefined instead of throwing an error.

b:: Optional method call:

let user = {};
user.greet?.(); // Does nothing, no error

c:: Optional chaining with arrays:
const users = [
    { name: "John", role: "admin" },
    { name: "Alex", role: "user" }
];

const firstUserRole = users[0]?.role; // Accessing the role of the first user safely --> "admin"
const thirdUserRole = users[2]?.role; // Accessing the role of a non-existent user safely --> undefined, no error thrown 

sub Nullish coalescing operator (??):
The nullish coalescing operator (??) returns the right-hand side operand when the left-hand side operand is null or undefined. It is useful for providing default values.   

const user = {
    name: "John",
    age: null
};

a:: Using nullish coalescing operator to provide a default value for age
const age = user.age ?? 25; // age will be 25 because user.age is null

b:: Using nullish coalescing operator to provide a default value for a non-existent property
const country = user.country ?? "Canada"; // country will be "Canada" because user.country is undefined

c:: Difference between nullish coalescing operator (??) and OR operator (||):
|| checks whether the value is falsy.
?? checks whether the value is specifically null or undefined.

const user = {
    name: "John",
    age: 0,
    country: ""
};

const age = user.age || 25; // age will be 25 because user.age is 0 (falsy)
const country = user.country || "Canada"; // country will be "Canada" because user.country is "" (falsy)    

d:: Important: When should you use || vs ??:
|| — use the default when the value is falsy.
?? — use the default only when the value is null or undefined.

const age = 0 || 25;  // 25
const age = 0 ?? 25;  // 0

e:: Using ?. and ?? together:

let user = {
    name: "Javid"
};

let city = user?.address?.city ?? "Unknown";
console.log(city); // Unknown

sub default value:

a:: in function:
Because JavaScript has default parameters, which handle missing or undefined arguments automatically.
The default is used when the value is undefined or missing, not when it's null, false, 0, or "".

function greet(name = "Guest") {
    return `Hello, ${name}`;
}
console.log(greet()); // Hello, Guest

b:: in array:
const [a = 10, b = 20] = [5];
console.log(a); // 5
console.log(b); // 20

let e;
const arr = [30,40]
const [a = 10, b = 20, c = 3] = [...arr];
console.log(a); // 30
console.log(b); // 40
console.log(c); // 3
console.log(d); // ReferenceError — not undefined, because d was never declared
console.log(e); // undefined — declared but not assigned

c:: in object:
const person = {};
const { name = "Guest", age = 30 } = person;
console.log(name); // Guest
console.log(age);  // 30
name → doesn't exist → undefined → uses "Guest".
age → doesn't exist → undefined → uses 30.

const { name = "Guest", age = 30 } = {};  // empty object is desctructured. 
console.log(name); // Guest
console.log(age);  // 30
name → doesn't exist → undefined → uses "Guest".
age → doesn't exist → undefined → uses 30.

below default values aren't used because object has values.
const person = {
    name: "Javid",
    age: 36
};

const { name = "Guest", age = 30 } = person;
console.log(name); // Javid
console.log(age);  // 36

HEADER Truthy and Falsy values:

Truthy value	Why true?	                Falsy value	    Why false?
1	            Non-zero number	            0	            Numeric zero
-1	            Non-zero number	            -0	            Negative zero
100	            Non-zero number	            NaN	            Not a valid number
"Hello"	        String contains characters	""	            Empty string means there are no characters inside it.
"0"	            String, not numeric zero	false	        Boolean false
"false"	        Non-empty string	        null	        Represents intentional absence
" "	            Contains a space character	undefined	    Value not assigned
[]	            Array object exists	
[1, 2]	        Array object exists	
{}	            Object exists	
{name: "John"}	Object exists	
function(){}	Function object exists


HEADER Loops and Iteration:

a:: for loop:

for (let i = 0; i < 5; i++) {
    console.log(i);
}

b:: while loop:
A while loop executes as long as its condition is true.

let i = 1;

while (i <= 5) {
    console.log(i);
    i++;
}

c:: do...while loop:
Similar to while, but it executes the code at least once, even if the condition is false, and then it continues to execute the loop as long as the condition is true.

let i = 10;

do {
    console.log(i);
    i++;
} while (i <= 5);
 // Output: 10. The loop executes once, then checks the condition and exits.

let i = null;

do {
    console.log(i);
    i++;
} while (i <= 5);

Output:
null
1
2
3
4
5
JavaScript automatically converts null to 0 when performing numeric operations.

let i = "";

do {
    console.log(i);
    i++;
} while (i <= 5);

Output
(empty line)  --> i++ converts "" to 0, then increments it to 1.
1
2
3
4
5

Comparison
Initial value	After i++	Loop behavior
null	        1	        Continues
undefined	    NaN	        Stops
""	            1	        Continues
" "	            1	        Continues
"2"	            3	        Continues
"hello"	        NaN	        Stops
0	            1	        Continues
false           1           Continues (false Numeric value is 0)
true            2           Continues (true number value is 1)

JS:
let a = "2";
console.log(a + 3); // "23"
console.log(a - 3); // -1
console.log(a * 3); // 6
console.log(a / 2); // 1
console.log(a++);   // 2 --> post-increment: return old value first and increment 
console.log(a);     // 3 (new value)
let b = "3";
console.log(++b);   // 4 --> pre-increment: increment first and return new value

let a = false;
console.log(a++); // 0 (old numeric value)
console.log(a);   // 1

let a = true;
console.log(a++); // 1 (old numeric value)
console.log(a);   // 2
console.log(typeof a); // "number" --> After incrementing, a becomes a number, not a Boolean.

let a = 5;
let b = a++;
console.log(a); // 6 --> a++ increments a and a becomes 6
console.log(b); // 5 --> old value of a is returned to b before increment and b becomes 5

Java:
String a = "2";
System.out.println(a + 3); // "23"
// System.out.println(a - 3); // Compilation error
// System.out.println(a * 3); // Compilation error
// a++;                       // Compilation error

The increment operator (++) performs these steps:
1. Converts the value to a number.
2. Adds 1.
3. Assigns the result back to the variable.

 d:: for...of loop:
The for...of loop iterates over iterable objects like arrays, strings, maps, and sets. Very useful when working with arrays. 
What is an iterable? An iterable is an object that JavaScript allows you to go through one value at a time.

Common examples include:
- Arrays
- Strings
- Maps
- Sets

Strings are also iterable!

const name = "John";
for (const character of name) {
    console.log(character);
}

J
o
h
n

const browsers = ["Chrome", "Firefox", "Edge"];

for (const browser of browsers) {
    console.log(browser);
}

Chrome
Firefox
Edge

Can we use for...of with objects? Not directly with ordinary objects.

const user = {
    name: "John",
    age: 30
};

for (const item of user) {
    console.log(item);    // This throws a TypeError because ordinary objects are not iterable.
}

However, you can use Object.entries():

for (const [key, value] of Object.entries(user)) {
    console.log(key, value);
}

name John
age 30

e:: for...in loop:
The for...in loop iterates over the enumerable properties of an object. It is useful for iterating through object keys. 
Best for objects, not arrays. For arrays, use for...of or traditional for loop. Because for...of loop returns value actual value. 
But for...in loop returns property keys (array indexes).
JavaScript properties have an internal attribute called enumerable, which can be either true or false. Can check:

console.log(Object.getOwnPropertyDescriptor(user, "name"));
{
    value: "John",
    writable: true,
    enumerable: true,
    configurable: true
}

In JavaScript, an attribute (property) is non-enumerable when it is intentionally hidden from certain property-iteration operations, such as Object.keys() and for...in.
But why would JavaScript hide a property? To keep internal or implementation details out of normal iteration:

const user = {
    name: "Javid",
    age: 36
};

Object.defineProperty(user, "id", {
    value: 123,
    enumerable: false
});

console.log(user.name); // Javid
console.log(user.id);   // 123
console.log(Object.keys(user)); // ["name", "age"]

Notice that id still exists and is accessible. It simply doesn't appear in Object.keys().

1. iterating over keys of an object:

const user = {
    name: "John",
    age: 30,
    role: "QA Engineer"
};

for (const key in user) {
    console.log(key);
}

2. iterating over values of an object:

for (const key in user) {
    console.log(user[key]); // bracket notation used for dynamic access of property values
}

3. why for...in loop is bad for array:

const browsers = ["Chrome", "Firefox", "Edge"];

for (const index in browsers) {
    console.log(index); 
}
Output: 0 1 2. Notice that for...in returns the indexes (keys), not the values.
*/

