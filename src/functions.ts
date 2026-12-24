function login(user: string, pass: string): string{
    return `Logged in as ${user}`;
}

const result = login("admin", "1234");
console.log(result);

const double = (n: number): number => n*2;
console.log(double(10));

function calculateTotal(price: number, qty: number, discount = 0){
    const total = price * qty;
    return total - discount;
}

const isExpensive = (price: number): boolean => price > 100;
console.log(calculateTotal(20,3));
console.log(calculateTotal(20,3,10));
console.log(isExpensive(150));
console.log(isExpensive(calculateTotal(20,3)));