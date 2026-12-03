// assignment 1
/*for(let i = 5; i <= 1;i--)
{
    console.log(i);
}
console.log("start!");*/

// assignment 2
/*const subjects = ["JavaScript", "HTML", "CSS", "C#"];

console.log(subjects.length);
console.log(subjects[0]);
console.log(subjects[2]);
console.log(subjects[4]);
for(let l = 0; l <= 3;l++)
{
    console.log(subjects[l]);
}*/

// assignment 3
/*console.log(greet("sam"));
console.log(square(4));
console.log(square(-3));
console.log(isAdult(18));
console.log(isAdult(17));
function greet(name) 
{
    return "Hello " + name;
}
function square(number) 
{
    return number * number;
}
function isAdult(age)
{
if(age >=18)
{
    console.log("true");    
} 
else
{
    console.log("false");
}*/

//assignment 4


/*console.log("Book: €" + priceInclVat(20));
console.log("Pen: €" + priceInclVat(10));
console.log("Bag: €" + priceInclVat(50));*/

// assignment 5
/*
const prices = [10, 20, 50];

for (let p = 0; p < prices.length; p++)
{
    console.log(priceInclVat(prices[p]));
}

function priceInclVat(price)
{
    return (price * 1.21).toFixed(2);
}*/

// assignment 6

function sayHello()
{
    console.log("Hello World!");
}
let counter = 0;
function countUp() {
    counter++;
    console.log("Number of clicks: " + counter);
}
const name = ['sam', 'noor'];
function greet(name)
{
    console.log("hello " + name);
}