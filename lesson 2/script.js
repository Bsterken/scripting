// Given code: leave these lines in place. You use them in exercise 6.
function show(id, text) 
{
    document.getElementById(id).textContent = text;
}
show("title", `Profile card of ${name} + age ${age}, 
city ${city}, 
status ${status},
 `);
const name = "Sam";
let age = 18;
const city = "Eindhoven";
console.log(name);
console.log(age);
age = 19;
console.log(age);
const status = "student";

