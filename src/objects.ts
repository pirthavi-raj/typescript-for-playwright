const user = {name: "Ali", age: 30, isAdmin: false};
console.log(user.name);
user.age = 31;

const booking = {
    guest: "Ali",
    dates: {checkin: "2027-01-10"},
};
console.log(booking.dates.checkin);

const loginData = {username: "Pirthavi", password: "hello123", expectedMessage: "Hi"};
console.log(`Login in as ${loginData.username}`);

const testuser = [
    {username: "admin", shouldPass: true},
    {username: "wrong_user", shouldPass: false},
    {username: "", shouldPass: false},
];

for(const u of testuser){
    console.log(`${u.username || "(empty)"} -> expected pass: ${u.shouldPass}`);
}
