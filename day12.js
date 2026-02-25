let products = [
    { id: 1, name: "Laptop", price: 1000, stock: 5 },
    { id: 2, name: "Phone", price: 600, stock: 10 },
    { id: 3, name: "Tablet", price: 300, stock: 7 }
];

function addproduct(newproduct) {
    products.push(newproduct);    
    console.log(products);
};

addproduct({ id: 4, name: "water", price: 10, stock: 105 })

function buyproduct(productId){
    let product = products.find(p => p.id === productId);

    if (!product) {
        console.log("Product is not found.");
        return;
    }
    if (product.stock <= 0) {
        console.log("Out of Stock");
        return;
    }
    else product.stock--;
    console.log("Purchase successful");
    console.log(product);
}

buyproduct(4);
