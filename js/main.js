/* 
^ Q1
var userName = window.prompt("Enter Your Name: ")
var userAge = Number(window.prompt("Enter Your Age: "))
console.log("Hello " + userName +"! You are " + userAge + " years old and you were born around " + (2026-userAge))
*/


/*
^ Q2
var userAmmount = Number(window.prompt("Enter Your Ammount (egp)"))
var USD = 47.22
var EUR = 54.35
var GBP = 61.95
console.log(userAmmount + " EGP = $" + (userAmmount/USD) + " USD, €" + (userAmmount/EUR) + " EUR, £" +(userAmmount/GBP) + " GBP");
*/

/*
^ Q3
var userNum = Number(window.prompt("Enter Your Number"))
if (userNum % 2 == 0){
    console.log(userNum + " is an even number");
}else{
    console.log(userNum + " is an odd number")
}
*/

/*
^ Q4
var hour =10
if (0<=hour && hour<=11){
    console.log("Good morning!");
}else if(12<=hour && hour<=17){
    console.log("Good afternoon!")
}else if(18<=hour && hour<=23){
    console.log("Good evening!")
}else{
    console.log("Try Again (Enter a number between 0 and 23)");
}
*/

/*
^ Q5
var score1 = Number(window.prompt("Enter Your Score 1"))
var score2 = Number(window.prompt("Enter Your Score 2"))
var score3 = Number(window.prompt("Enter Your Score 3"))
var sum = score1 + score2 + score3
var avg = sum/3
if (avg>= 50){
    console.log("Average: " + avg + ", Status: Pass")
}else{
    console.log("Average: " + avg + ", Status: Fail")
}
*/

/*
^ Q6
var num1 = Number(window.prompt("Enter Your Num 1"))
var num2 = Number(window.prompt("Enter Your Num 2"))
var operator =(window.prompt("Enter Your operator (+ , / , * , -)"))
switch (operator){
    case "+":
        console.log(num1 + num2);
        break;
    case "-":
        console.log(num1 - num2);
        break;
    case "*":
        console.log(num1 * num2);
        break;
    case "/":
        console.log(num1 / num2);
        break;
    default:
        console.log("Try Again (Enter an operator (+ , / , * , -)");
        
}
*/

/*
^ Q7
var num = Number(window.prompt("Enter Your Num"))
for(var i=1 ; i<=10 ; i++){
    console.log(`${i} * ${num} = `+ i*num);
}
*/

/*
^ Q8
for(var i=2 ; i<=10 ; i++){
    if (i%2 == 0){
        console.log(i);
    }
}
*/

/*
^ Q9
* **********************
var factorial = 1;
for (var i = 1; i <= 5; i++) {
    factorial *= i;
}
console.log(factorial);
*/

/*
^ Q10
* **********************
var n = 1;
while(n * n <= 50){
    n++;
}
console.log(n);
*/

/*
^ Q11
* **********************
var num1 = Number(window.prompt("Enter Your Num 1"))
var num2 = Number(window.prompt("Enter Your Num 2"))
num1 = num1 + num2
num2 = num1 - num2
num1 = num1 - num2
console.log("After Swapping: num1="+num1+", num2="+num2);
*/

/*
^ Q12
var userAge = Number(window.prompt("Enter Your Age: "))
var hasTicket =(window.prompt("Enter if you has a ticket(yes or no)"))
if(userAge>=18 || hasTicket=="yes"){
    console.log("Access granted: true");
}else{
    console.log("Access granted: false");
}
*/

/*
^ Q13
var num1 = Number(window.prompt("Enter Your Num 1"))
var num2 = Number(window.prompt("Enter Your Num 2"))
var num3 = Number(window.prompt("Enter Your Num 3"))
if (num1>num2 && num1>num3){
    console.log("Largest number is: "+num1);
}else if(num2>num1 && num2>num3){
    console.log("Largest number is: "+num2);
}else{
    console.log("Largest number is: "+num3);
}
*/

/*
^ Q14
var hours = Number(window.prompt("Enter Your hours worked"))
var rate = Number(window.prompt("Enter Your hourly rate"))
Regular = hours * rate
if(hours>40){
    Overtime= (1.5 * rate)
}else{
    Overtime=0
}
console.log("Regular: $"+ (Regular)+ ", Overtime: $"+ Overtime + " Total: $"+ (Regular + Overtime));
*/

/*
^ Q15
var weight = Number(window.prompt("Enter Your weight(kg)"))
var height = Number(window.prompt("Enter Your height(m)"))
var bmi = weight/(height**2)
if(bmi <18.5){
    console.log("BMI: " + bmi + " - Underweight");
}else if(bmi>=18.5 && bmi<=24.9){
    console.log("BMI: " + bmi + " - Normal weight");
}else if(bmi>=25 && bmi<=29.9){
    console.log("BMI: " + bmi + " - Overweight");
}else{
    console.log("BMI: " + bmi + " - Obese");
}
*/

/*
^ Q16
var ammount = Number(window.prompt("Enter Your ammount"))
tax = ammount * 0.10
if(ammount>100){
    discount = ammount * 0.05
}else{
    discount = 0
}
final = ammount + tax - discount
console.log("Subtotal: $" + ammount + ", Tax: $" + tax +", Discount: $" + discount + ", Final: $" + final);
*/

/*
^ Q17
var currentBalance = 500
var operation = Number(window.prompt("get operation (1:Balance, 2:Withdraw, 3:Deposit)"))
var ammount
if(operation==1){
    console.log("Your balance is: " + currentBalance);
}else if(operation==2){
    ammount = Number(window.prompt("Enter Your ammount"))
    console.log("Withdrew $"+ ammount +". New balance is: " + (currentBalance - ammount));
}else if(operation==3){
    ammount = Number(window.prompt("Enter Your ammount"))
    console.log("Deposite $"+ ammount +". New balance is: " + (currentBalance + ammount));
}else{
    console.log("Try Again (get operation (1:Balance, 2:Withdraw, 3:Deposit)");
}
*/

/*
^ Q18
for(var i=1 ; i<=100 ; i++){
    if(i%3==0 && i%5==0){
        console.log("FizzBuzz");
    }else if(i%3==0){
        console.log("Fizz");
    }else if(i%5==0){
        console.log("Buzz");
    }else{
        console.log(i);
    }
}
*/

/*
^ Q 19
* important********************************
var rows = Number(window.prompt("Enter number of rows"));
for(var i = 1; i <= rows; i++){
    var stars = "";
    for(var j = 1; j <= i; j++){
        stars += "*";
    }
    console.log(stars);
}
*/


/*
^ Q 20
* **************************************
var num = window.prompt("Enter a number");
var sum = 0;
for(var i = 0; i < num.length; i++){
    sum += Number(num[i]);
}
console.log("Sum of digits: " + sum);
*/