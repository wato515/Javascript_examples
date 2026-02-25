let a = 10;
let b = 12;
console.log(a + b);  // Addition


console.log(a > b);
console.log(a === 13); // true
console.log(a);
console.log(a !== b);  // true

function greeting(name) {
    return "Hello "+name;
}
console.log(greeting("Kail"))

function add(x,y) {
    return x+y;
}

console.log(add(30, 20))

const multiply = (x, y) => {
    return x*y;
}

console.log(multiply(3,5))

const square = num => num*num;
console.log(square(10))

const isAdult = age => {
    if (age>= 18) {
        return "Adult";
    }
    else return "Minor";
}
console.log(isAdult(20))