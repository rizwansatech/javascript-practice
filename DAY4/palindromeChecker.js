const prompt = require('prompt-sync')();

function isPalindrome(word){
        let original = word.toLowerCase();
        let reversed = original.split('').reverse().join('');

        return original === reversed ? true : false;

}


let input = prompt("Enter the word you want to check : ");

if(isPalindrome(input)){
    console.log(`YES... ${input} is a palindrome word...`);
}else{
    console.log("NO... It is not a palindrome word...");
}