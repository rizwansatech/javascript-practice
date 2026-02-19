let weight = 61; /* in kg */
let height = 1.62; /*in meters*/

let bmi = weight / (height * height);

if(bmi < 18.5){
    console.log("Your BMI is ",bmi);
    console.log("You are lying in Underweight category..");
}else if(bmi >=18.5 && bmi < 25){
    console.log("Your BMI is ",bmi);
    console.log("You are lying in Normal category..");
}else if(bmi >=25 && bmi < 30){
    console.log("Your BMI is ",bmi);
    console.log("You are lying in Overweight category..");
}else if(bmi >=18.5 && bmi < 25){
    console.log("Your BMI is ",bmi);
    console.log("You are lying in Normal category..");
}else{
    console.log("Your BMI is ",bmi);
    console.log("You are lying in Obese category..");
}