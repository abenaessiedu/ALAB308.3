// //PART 1: FIZZ BUZZ
let n = 1
 for (let n = 1; n <= 100; n++) {
    if (n % 3 ==0 && n % 5 ==0)
        console.log('fizzbuzz'); 
    else if (n % 3 == 0) {
        console.log ('fizz')
    }
    else if (n % 5 == 0) {
        console.log ('buzz')
    } else {console.log (n)}
 }

// //PART 2: PRIME TIME 
//PRIME NUMBERS: 2	3	5	7	11	13	17	19	23	29	31	37	41	43	47
//can't divide a number by anything but itself 
let n = 9; // not a prime number 
//create a loop that searchs for the next prime number, starting at n and incrementing from there 
for (let i = n + 1; ; i++) {
   


    // n + 1 = 10 
    // n / j 
    // 10 / 9 
    // 10 / 8
    // 10 / 7
    // 10 / 6
    // 10 / 5 <--not prime  
    // 10 / 4 
    // //10 / 3
    // //10 / 2 <-- stop here  

    let isPrime = true

    for (let j = n - 1; j >= 2; j--) {
        // i is 10 and j is 9 (in the first iteration)
        //checking if i (10) is divisible by j (9,8,7,6,5)
        
        if (i % j === 0) {
            // not prime because j is not 1 or the number itself 
            isPrime = false;
            break;
        }
        
    }
    //if we go through the nested loop and isPrime is still true, then the current number (i) must be prime 
        if (isPrime === true) {
            console.log(i);
            break; // exists the outer loop 
        }
}


// //PART 3: FEELING LOOPY 
const csv = "ID,Name,Occupation,Age\n42,Bruce,Knight,41\n57,Bob,Fry Cook,19\n63,Blaine,Quiz Master,58\n98,Bill,Doctor’s Assistant,26";
const table = csv.split("\n")
console.log(table)

let arr2 = [];
for (i of table){
    arr2.push(i.split(","));
}
console.log(arr2);





