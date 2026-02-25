let student = {
  name: "Kail",
  age: 25,
  course: "MERN",
  isActive: true
};

console.log(student);

console.log(student.name);      // dot notation
console.log(student.age);    // bracket notation

let students = [
  { name: "Kail", age: 25 },
  { name: "John", age: 17 },
  { name: "Sarah", age: 22 }
];

console.log(students[0].name); // Kail

students.forEach(student => {
    console.log(student.name + " is " + student.age)
});

let person = {
  firstName: "Kail",
  lastName: "Walker",
  age: 25
};

let { firstName, age } = person;

console.log(firstName);
console.log(age);

console.log("------------------------------");

let users = [
    {name:"Kail", email:"kail@gmail.com", isAdmin:true},
    {name:"Mike", email:"mike@gmail.com", isAdmin:false},
    {name:"Belle", email:"belle@gmail.com", isAdmin:false},
];

users.forEach(user => console.log(user.email));

let Admins = users.filter(user => {
    return user.isAdmin == true
});
console.log(Admins);

users.forEach(({name,email})=>console.log(name,email))

console.log("------------------------------");

let product = {
  name: "Laptop",
  price: 1200,
  brand: "Dell"
};

let {name, price} = product;

console.log(name, price)

product.price = 1000;
({ name, price } = product);

console.log(price)