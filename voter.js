function voter(age, id, registered) {
    
    if (age < 18 || age == NaN) {
        console.log("Underage.");
    } else if(age > 18 && id == false) {
        console.log("Must have an ID.");
    } else if(registered == false){
        console.log("You must be a registerd voter.");
    } else{
        console.log("You can vote.");
    }
  
    
}

voter(20,true,true)