let product = {
    name : "Glass",
    price : 50,
    stock : 5
};

let updatedProdut = {
    ...product,
    price : 60,
    category : "Available things."
}

function multiply(multiplier, ...numbers){
    return numbers.map(num => num*multiplier)
}

console.log(multiply(2, 3,5,5,7,8,6,4,));

function createUser(name = "Dite", role = "admin"){
    return {
        name : name,
        role : role
    };
}
console.log(createUser());