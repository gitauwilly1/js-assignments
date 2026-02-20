 let password = 1234;
 let attempts = 3;

 for (let i = 1; i <= attempts; i++){
     let enteredPin = Number(prompt('Enter PIN:'));

     if (enteredPin === password){
         console.log('Access Granted.');
         break;
     } else {
         console.log('Access Denied.')
     }
 }