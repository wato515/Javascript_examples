let numbers = [1,2,3,4,5];
console.log(numbers);

numbers.forEach(num => console.log(num)
)

let change = numbers.map(num => {
    return num*3
})
console.log(change)

let filtered = numbers.filter(num => {
    return num % 2 == 0;
})

console.log(filtered);

let students = [
    {name:"Kail", age:24},
    {name:"Mike", age:15},
    {name:"Belle", age:23},
];

let result = students.filter(student => student.age >=18);
console.log(result);

let products = [
    {name:"Lighter", price:120},
    {name:"noodle", price:30},
    {name:"waters", price:40},
    {name:"waters", price:80},
];

let mapper = products.map(product => product.price-10);
console.log(mapper);

let filtered1 = products.filter(product => product.price>=50);
console.log(filtered1)

products.forEach(product => console.log(product.name));

