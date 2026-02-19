const prompt = require('prompt-sync')();

function passwordGenerator(len) {
    const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
    let password = '';

    for (let i = 0; i < len; i++) {

        let index = Math.floor(Math.random() * charset.length);

        password += charset[index];

    }

    return password;
}

let choice;

do {
    let lenght = Number(prompt("Enter the lenght you want (4-8) : "));

    if (lenght >= 4 && lenght <= 8) {
        let newPassword = passwordGenerator(lenght);

        console.log(`Your secure password is ${newPassword}`);
        break;

    } else {
        console.log("Lenght should be between 4 and 8");
        choice = prompt("Do you want to continue : Y or N: ");

    }
}while(choice == 'y' || choice == "Y");





