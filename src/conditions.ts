const price = 120;
const isMember = false;

if(price <= 100 && !isMember){
    console.log("Free Shipping");
}
else {
    console.log("Shipping: 4.99");
}

const label = isMember ? "Member" : "Guest";
console.log(label);

let stock = 3;
if(stock === 0){
    console.log("Out of Stock");
}
else if(stock < 5){
    console.log("Only a few left");
}
else {
    console.log("In Stock");
}


const canBuy = stock > 0 ? "yes" : "no";
console.log(canBuy);