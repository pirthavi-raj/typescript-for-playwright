// const user = "Ali";
// const msg = `Welcome, ${user}!`;
// console.log(msg);

// const raw = " $29.99 ";
// const clean = raw.trim().replace("$", "");
// const price = Number(clean);

// console.log(price + 1);
// console.log(msg.includes("Ali"));  //check if Ali is avalaible in message.

//From the text " Total: $149.50 " get the number 149.5. 
// Print it, print whether it is greater than 100, and print a sentence with a template string.

const num = " Total: $149.50 ";
const clean = num.trim().replace("Total: $", "");
const total = Number(clean);

console.log(total);
console.log(total > 100);
console.log(`Order total is ${total} euro`);