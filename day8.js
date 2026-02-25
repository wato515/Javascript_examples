let orders = [
  { product: "Laptop", price: 1000 },
  { product: "Phone", price: 1600 },
  { product: "Tablet", price: 300 }
];

let total = 0;
let top = 0;
for(let order of orders){
    total += order.price;
    if (order.price>500) {
        console.log(order);
    }
    if (order.price>top) {
        top = order.price
    }
}
console.log(total);
console.log();