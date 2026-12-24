const browsers: string[] = ["chromium", "firefox"];
browsers.push("webkit");    //add item at end
console.log(browsers.length);
console.log(browsers[2]);


for(const b of browsers){
    console.log(`Run tests on ${b}`);
}

const usernames:  string[] = ["pirthavi", "sahil", "anshul"];
usernames.push("yogesh");
console.log(usernames.length);
console.log(usernames[1]);

for(const u of usernames){
    console.log(`Testing login for ${u}`);
}

console.log(usernames[usernames.length - 1]);
for(let i = 0; i<usernames.length; i++){
    console.log(i, usernames[i]);
}