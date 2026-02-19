const prompt = require('prompt-sync')();

const secretNum = Math.floor(Math.random() * 10);
console.log("Welcome to number guessing game....!!!");

let guess = 0;
let attempt = 0;

while(secretNum !=  guess){
    guess = Number(prompt("Enter your guess: "));
    attempt++;

    if(secretNum > guess){
        console.log("Too small... Try with a larger number...");
    }else if(secretNum < guess){
        console.log("Too high... Try with a small number...");

    }else if(secretNum == guess){
        console.log(`Great you have done in ${attempt} attempts...!!!!`)
    }else{
        console.log("Invalid number.....")
    }
    

}
