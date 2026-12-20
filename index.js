const {add} = require("./modules/calculator");
const {subtract} = require("./modules/calculator");
const {multiply} = require("./modules/calculator");
const {divide} = require("./modules/calculator");
const {greeting} = require("./modules/greetings");

console.log(greeting("wisdom"));

console.log(divide(4,5));
console.log(multiply(9,0));
console.log(add(9,0));
console.log(subtract(3,2));