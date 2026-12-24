
const baseUrl : string = "http://shop.test";
let itemsInCart = 0;
const isLoggedIn : boolean = true;

itemsInCart = itemsInCart + 2;
//itemsInCart = "Two";

//Error : Because this is type infernece and Typp 'string' is not assignable to type 'number'.

const brwoserName: string = "Chromium";
let timeout: number= 30000;
let retries  = 0;
const headless: boolean = true;

retries = retries +2;
//retries = "three";

console.log(brwoserName, timeout, retries, headless);


//Variables
const city: string = "Berlin";
console.log(city);

let hello = 0;
hello  = 1;
hello = hello + 1;
console.log(hello);


