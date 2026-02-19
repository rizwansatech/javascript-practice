const prompt = require('prompt-sync')();

function convertToFahrenheit(celsius){
    let result = (celsius * 1.8) + 32;
    return result;

}

function convertToCelsius(far){
    let result = (far - 32 ) / 1.8;
    return result;
}

let temp = Number(prompt("Enter the temperature value: "));
let choice = prompt(`Enter (c) for convert to celsius and (f) for fahrenheit : `);

if(choice == "c" || choice == "C"){
    let output = convertToCelsius(temp);
    console.log(`${temp} fahrenheit is equalent to ${output.toFixed(2)} degree celsius`);
}else if(choice == "f" || choice == "F"){
    let output = convertToFahrenheit(temp);
    console.log(`${temp} degree celsius is equalent to ${output.toFixed(2)} fahrenheit`)
}else{
    console.log("Wrong choice..!!!");
}