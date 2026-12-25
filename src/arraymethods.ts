const products = [
  {name: "Pirthavi", price: 12},
  {name: "Raj", price: 50},
  {name: "Kumar", price: 95},
];

const names = products.map(p => p.name);
const cheap = products.filter(p => p.price < 50);
const Kumar = products.find(p => p.name === "Kumar");
const allPriced = products.every(p => p.price > 0);

console.log(names);
console.log(cheap.length, Kumar?.price, allPriced);


const price = [19.99, 5, 120, 45];

const withTax = price.map(p => p * 1.19);
const firstBig = price.find(p => p > 100);
const allBelow200 = price.every(p => p < 200);
//const isSorted = price.every((p, i) => i === 0 || price[i - 1] <= p);

console.log(withTax);
console.log(firstBig);
console.log(allBelow200);