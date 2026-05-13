//for loop (initializer, condition)
for (let i = 0; i < 5; i++) { //for ( let where we start; when we stop ; how we change)
    //scope
    console.log(i);
}

//first time loop runs...
//i = 0 
//true

//second time loop runs...
//i = 1

//third time loop runs...
//i = 2


//fourth time loop runs... 
//i = 3

//fifth time loop runs...
//i = 4

//sixth...
//i = 5

//we don't get to seven (the condition breaks because 5 is not > than 5) 

//EXERCISE 1: COUNT DOWN FROM 10 TO 1 
for (let i = 10; i >= 1; i--){
console.log(i);
}