//EXERCISE 1: COUNT DOWN FROM 10 TO 1 
//for (let i = 10; i >= 1; i--){
//console.log(i);
//}
//if (i === 1) {
// break;
// }

//EXERCISE 2: Output odd numbers from 1 to 10.
//for (let i = 1; i <= 10; i += 2) {
     // console.log(); 
//}
  

//EXERCISE 3: Output even number from 1 to 10.
 //for (let i = 2; i <= 10; i += 2) {
    //console.log(i);
 //}

//EXERCISE 4: Output multiples of 3, starting at 6 and ending at 60.
//for(let i =6; i <= 60; i += 3 ){
    //console.log(i)
//}

//EXERCISE 5: Output an increasing number of # symbols, from 1 to 7, as shown below.
 //let s = "#"; //just keeping track of what we're printing 
//for (let i = 1; i <= 7; i++){ //counting the iteration of the loop, simply trying to get from 1 to 7. how may times it will print 
    //console.log(s)
    //s= s + "#"; // concatination (combining strings)
 //}
//#
//##
//###
//####
//#####
//######
//#######

//EXERCISES WITH GROUP 
// EXAMPLE 1: Count down to 0 from a given number.
for (let n = 20; n>= 0; n--){
    console.log(n)
}
//EXAMPLE 2: Log integers in multiples of 3 as long as they are less than 35.
for (let n2 = 3; n2 <= 35; n2 += 3){
console.log(n2)
}
// EXAMPLE 3: Print integers in multiples of 5 as long as they are less than 100.
for (let n3 = 5; n3 <= 100; n3 += 5){
console.log(n3)
}
// EXAMPLE 4: Print integers between 0 and 20 with the following conditions:
//All numbers divisible by 2 should be multiplied by 3 before they are output.
//All other integers should not be output.
for (let n4 = 0; n4 <= 20; n4++) {
    console.log ()
}

//
//console.log ("Hello World" [10])

// 
//const str = "Hello World"; 
//str[1]
//console.log(str.length)

//for (let i = 0; i < str.length; i++) {
    //console.log(str[i]); //with strings, we can access specific characters in the string. we have a string rep. by a variable str. 
    // we put the position/ index of the character in the brackets. the character always starts at 0. 
//}
//
const str = "antidisestablishmentarianism"
let letters = ""

for (let i = 0; i < str.length; i++) {
    //let letters = stri[i]
    if (str[i] === "i") {
        letters = letters += "EYE"; 
    } else {
        letters += str[i]; 
    }
}
console.log(letters, letters.length);

//console.log(letters, letters.length)

const str ="Hello World"; 

console.log(str.length);

console.log("for in loop");  // better fo objects 

//for in loop (in=index)
for (let property in str) { //the "property" part is the part you make up
    console.log(property); //shows us the index of each character 
}

console.log("for of loop:") // better for arrays 
console.log("for loop using continue") // better for arrays 


//for of loop (of = objects) 
for (let value of str) {
    console.log(value); //show us the characters of a string 

}

//continue statment-- jumps to the afterthough expression 
//we use continue here to skip the lowercase "l" character 
const str = "Hello World";

for (let i = 0; i < str.length; i++) {
	if (str[i] == "l") {
		continue; //skip the current iteration 
	}

	console.log(str[i]);
}
// 
const str = "Hello World";

for (const i in str) {
	if (str[i] == "l") {
		continue;
	}

	console.log(str[i]);
}

for (const c of str) {
	if (c == "l") {
		continue;
	}

	console.log(c);
}


//break statement--the escape hatch--gets you out of your loop 


//while loop structure---another way to loop; as long as the condition is true, the code within is executed. 
let i = 1; // THE INITIALIZER--you the declaration outside the scope (START)
while (i <= 100) { // (STOP)
    console.log(i); 
    //the afterthought 
    i++.  // (CHANGE)

}

//do-while loop: the do keyword indicates that a block of code should be executed
//then the while statement that follows loops that block off code evaluates as you would expect it to 
let x = 10;
// code block runs at least once (even if the condition is false)
do {
	x--;
	console.log(x);
} while (x > 50); 

//labeled statements--A label provides a statement with an 
// identifier that allows you to reference it elsewhere within a program. 
//give us a way to reference a loop later on (for break and contiue)
//useful with nested for or while loops 
myLoop: while (condition) {
	// do the things
} 