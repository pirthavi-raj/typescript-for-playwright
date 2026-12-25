interface Booking{
    firstname: string;
    totalprice: number;
    depositprice: boolean;
    additionalneeds? : string;    //optional
}

const b: Booking = {
   firstname: "Ali",
   totalprice: 50,
   depositprice: true,
};

console.log(b.firstname, b.totalprice, b.depositprice);
console.log(`The person name is ${b.firstname}`);


type Role = "admin" | "customer";

interface User {
    id: number;
    username: string;
    email: string;
    isActive: boolean;
    role: Role;
}

const user1: User = {id:1, username: "admin", email: "admin12@gmail.com", isActive: true, role: "admin"};
const user2: User = {id:2, username: "customer", email: "customer12@gmail.com", isActive: false, role: "customer"};

console.log(user1.username, user2.role);