const prompt=require("prompt-sync")();

let yourName = prompt ('Please enter your full name:');
let birthYear = prompt ('What year were you born?');

let currentYear = 2026 ;
let calculatedAge = currentYear - parseInt (birthYear) 

let employee = {
    name: yourName,
    age: calculatedAge,
    year: currentYear,
    isEmployee: true
}

console.log(employee);