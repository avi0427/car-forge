const Product = {
    pName : "Parker Jotter Stander CT Ball Pen (Black)",
    pRating : 4,
    pDeal : "Deal of the Day",
    pPrice : 270,
    pOffer : "5% off"
}
//console.log(Product);

const Profile = {
    Name : "shradhakhapra",
    isfollo : true,
    posts : 195,
    followers : 569 ,
    following : 4 ,
    Username : "Shradha Khapra",
    Bio : "Enterpreneur / Apna College / Ex-Microsoft, DRDO / To educate someone is the highest privilege"
}
// console.log(Profile);
// console.log("my" + 3 + "Avinash")

let apples = 2;
let oranges = 3;

//console.log( "shra" + "van" );

let a = 5
let b = 2
//arthimatic operators
//Binary operators
// console.log(`a + b = ${a + b}`)
// console.log(`a - b = ${a - b}`)
// console.log(`a * b = ${a * b}`)
// console.log(`a / b = ${a / b}`)
// console.log(`a % b = ${a % b}`)
// console.log(`a ** b = ${a ** b}`)

//Unary operators
// a = a + 1  //7
// console.log(a) //6
// console.log(++a) //7
// console.log(--b) //3

//assignment operators
// console.log(a = b)
// console.log(a += b)
// console.log(a -= b)
// console.log(a *= b)
// console.log(a %= b)
// console.log(a **= b)

//if statements

// let age = prompt(`enter your age`)
// if(age < 18){
//     console.log(`you are a minor ur age is ${age}`)
// }else if(age > 18 && age < 60){
//     console.log(`you are an adult ur age is ${age}`)
// }else if(age > 60){
//     console.log(`you are senior citizen and ur age is ${age}`)
// }else{
//     console.log(`invalid input`)
// }

// ternary operators
// let age = 2
// let result = age > 18 ? "adult" : "not adult";
// console.log(result)

// let num = prompt(`enter a number`)
// if(num % 5 == 0){
//     console.log(`the number ${num} is multiple of 5`)
// }else{
//     console.log(`the number ${num} is not multiple of 5`)
// }

let marks = prompt(`Enter your marks`)
if(marks >= 90 && marks <= 100){
    console.log(`you got A Grade & your marks are ${marks}`)
}else if(marks >= 70 && marks <= 89){
    console.log(`you got B Grade & your marks are ${marks}`)
}else if(marks >= 60 && marks <= 69){
    console.log(`you got C Grade & your marks are ${marks}`)
}else if(marks >= 50 && marks <= 59){
    console.log(`you got D Grade & your marks are ${marks}`)
}else if(marks >= 0 && marks <= 49){
    console.log(`you got F Grade & your marks are ${marks}`)
}else{
    console.log(`invalid input`)
}