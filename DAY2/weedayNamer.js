const prompt = require("prompt-sync")();

let dayNumber = Number(prompt("Enter the number : "));

let day;

switch(dayNumber){
    case 1:
        day = "Sunday";
        console.log(`Day ${dayNumber} is ${day}`);
        break;
    
    case 2:
        day = "Monday";
        console.log(`Day ${dayNumber} is ${day}`);
        break;

    case 3:
        day = "Tuesday";
        console.log(`Day ${dayNumber} is ${day}`);
        break;

    case 4:
        day = "Wednessday";
        console.log(`Day ${dayNumber} is ${day}`);
        break;
    
    case 5:
        day = "Thursday";
        console.log(`Day ${dayNumber} is ${day}`);
        break;

    case 6:
        day = "Friday";
        console.log(`Day ${dayNumber} is ${day}`);
        break;
    
    case 7:
        day = "Saturday";
        console.log(`Day ${dayNumber} is ${day}`);
        break;
    
    default:
        console.log("Invalid Number.., A week only have 7 days..");

    
}