//every() and some()
const numbers = [10, 20, 30, 40, 50];

const result1 = numbers.some(number => {
    console.log("Checking some:", number);

    if (number === 30) {
        return true;
    }

    return false;
});

const result2 = numbers.every(number => {
    console.log("Checking every:", number);

    if (number < 40) {
        return true;
    }

    return false;
});

console.log("Some result:", result1);
console.log("Every result:", result2);

/*
Checking some: 10
Checking some: 20
Checking some: 30 //loop stops as soon as truthy condition is returned 
Checking every: 10
Checking every: 20
Checking every: 30
Checking every: 40 //loop stops as soon as falsy condition is returned 
Some result: true
Every result: false
*/