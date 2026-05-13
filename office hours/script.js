console.log("")
//function name (parameters, parameters) {what code runs}
function calculateTrip(speed, mpg) {}
let miles = 1500 
let mpg = 30 
let speed = 55
let budget = 175
let fuelCost =3 

let gallons = miles / mpg 
let totalCost = gallons * fuelCost 
let hours = miles / speed 

//ex
//console.log ("apple")
//console.log ("pen")
//console.log ("apple" + "pen") // the plus sign just combines two things togther 


console.log("it requires "+gallons+" gallons of gas to go "+miles+" miles.") // the + allows you to insert the values into the sentence
console.log("It will cost $"+totalCost+" and take "+hours+".")

//when you are talking about strings, there is only one type of perator you can use. 
// if it is in quotes, its a stirng 

if(totalCost <= budget) {
    console.log("We can afford this trip")
} else {
    console.log("No vacation yet.")
    console.log("Budget is "+budget+" and you need "+(totalCost -budget)+" more.")
}

//functiion (gives it informtation--whatever is in parenthesis) {
// give it code
//}
calculateTrip (55,33)
console.log ()



