function TestSuite(name) {
    this.name = name;
}

TestSuite.prototype.run = function() {
    return `${this.name} is running`;
};

TestSuite.prototype.status = "PENDING"; //--> This creates a property on the prototype, not on the instances.

const loginTest1 = new TestSuite("Login Test");
const paymentTest1 = new TestSuite("Payment Test");

console.log(loginTest1.run()); //Login Test is running
console.log(paymentTest1.run());//Payment Test is running
console.log(loginTest1.run === paymentTest1.run); //true

console.log(loginTest1.status);//PENDING 
console.log(paymentTest1.status);//PENDING

console.log(loginTest1.hasOwnProperty("status"));//false
console.log(loginTest1.hasOwnProperty("name"));//true --> this.name = name creates an own property on each instance.


//Object.create()
const testPrototype = {
    status: "PENDING",

    run() {
        return `${this.name}: ${this.status}`;
    }
};

const loginTest2 = Object.create(testPrototype);
loginTest2.name = "Login Test";

const paymentTest2 = Object.create(testPrototype);
paymentTest2.name = "Payment Test";
paymentTest2.status = "FAILED";

console.log(loginTest2.run()); //Login Test: PENDING
console.log(paymentTest2.run());//Payment Test: FAILED
console.log(loginTest2.status); //PENDING
console.log(paymentTest2.status); //FAILED
console.log(loginTest2.hasOwnProperty("status")); //false --> it's testPrototype property
console.log(paymentTest2.hasOwnProperty("status")); //true --> JavaScript creates a new own property called status on paymentTest


//instanceof
function TestSuite(name) {
    this.name = name;
}

const testPrototype2 = {
    status: "PENDING"
};

TestSuite.prototype = testPrototype2; //replaces the existing TestSuite.prototype reference with testPrototype2.

const loginTest3 = new TestSuite("Login Test");

console.log(loginTest3 instanceof TestSuite);//true
console.log(loginTest3 instanceof Object); //true
console.log(loginTest3 instanceof Array); //false

console.log(Object.getPrototypeOf(loginTest3) === testPrototype2);//true
console.log(loginTest3.hasOwnProperty("name")); //true
console.log(loginTest3.hasOwnProperty("status")); //false
console.log(loginTest3.status); //PENDING
console.log(loginTest3.name); //Login Test


//overriding property and methods of prototype
const testPrototype3 = {
    status: "PENDING",

    run() {
        console.log(`Default run: ${this.status}`);
    }
};

const loginTest4 = Object.create(testPrototype3);

loginTest4.status = "PASSED";

loginTest4.run = function() {
    console.log(`Login run: ${this.status}`);
};

const paymentTest = Object.create(testPrototype3);

loginTest4.run();//Login run: PASSED
paymentTest.run(); //Default run: PENDING

delete loginTest4.status;
delete loginTest4.run;

loginTest4.run(); //Default run: PENDING
console.log(loginTest4.hasOwnProperty("status"));//false
console.log(paymentTest.status); //PENDING


//prototype inheritance
function TestSuite(name) {
    this.name = name;
}

TestSuite.prototype.run = function() {
    console.log(`${this.name} is running`);
};

function LoginTest(name, browser) {
    TestSuite.call(this, name);
    this.browser = browser;
}

LoginTest.prototype = Object.create(TestSuite.prototype);
LoginTest.prototype.constructor = LoginTest;

LoginTest.prototype.login = function() {
    console.log(`${this.name} is testing login on ${this.browser}`);
};

const test = new LoginTest("Login Test", "Chrome");