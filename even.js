let number1 = 10;

if (number1 % 2 ===0) {
    console.log("Even number.")
} else {
    console.log("Odd number.")
}


let number2 = -9;

if (number2 > 0) {
    console.log("Positive number")
} else if (number2 === 0) {
    console.log("Equal to zero")
} else {
    console.log("Negative number")
}


let balance = 1000;
let withdrawalAmount = 200;
let newBalance = balance - withdrawalAmount;


if (withdrawalAmount <= 0 || isNaN(withdrawalAmount)) {
        console.log("Invalid withdrawal amount.");
    
} else if (withdrawalAmount > balance) {
    console.log("Insufficient funds.")
    
} else {
   console.log("Transaction successful.") 
   console.log(`Remaining balance: ${newBalance}`)
}
