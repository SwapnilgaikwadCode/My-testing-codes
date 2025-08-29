//primitive data type -- primitive are simple data types that cannot br changed

// 1 Number: - // represents numeric values (e.g., 10, 3.14)  --( integers and floating ) 
// it inculdes both integers (-infinity to infity) and floating-point numbers (-infinty.infity to +infinty.infity )


// examples of numbers
let integerNumber = 42; // an integer   
let floatingNumber = 3.14; // a floating-point number

console.log(integerNumber)
console.log(typeof integerNumber)

// you can perfom arithmetic operations on numbers
// addtion (+)
// subtraction(-)
// multiplication(*)
// division(/)
// modulus (remainder)(%)

console.log(2+2) //4
console.log(10 - 5) //5
console.log(3 * 4)  //12
console.log(10 / 2) //5
console.log(10 % 3) // Output: 1 (remainder of 10 divided by 3) 

// every datatype has some methods and properties associated with it

// methods are used to perform operations on the data type
// properties are used to access information about the data type


// methods for number data type 
// conversion methods

// floating point to integer
// Math --> keyword in JavaScript that provides mathematical 

// 1 Math.floor() - rounds down to the nearest integer

// 10.00 --> 10.00 --> 10.99 -->11

let num1 = 10.99;
let roundedDown = Math.floor(num1);
console.log(roundedDown); // Output: 10

// to do in one line 

console.log(Math.floor(10.99))

// 2 Math.ceil() - rounds up to the nearest integer
let num2 = 10.01
let roundedUp = Math.ceil(num2)
console.log(roundedUp); // Output: 11


// 3 Math.round() - rounds to the nearest integer
// if the decimal part is 0.5 or greater (10.sometinhg  --> ifg something is greater 0.5), it rounds up; otherwise, it rounds down (10.00 -->10.05)

let num3 = 10.05;
let num4 = 10.99
let num5 = 10.00

console.log(Math.round(num3)) // 10
console.log(Math.round(num4)) //11
console.log(Math.round(num5)) //10

// Math.toFixed() - formats a number using fixed-point notation

let num6 = 10.123456789;

console.log(num6.toFixed(1)) // 10.1

console.log(num6.toFixed(2)) //10.12

console.log(num6.toFixed(3)) //10.123

// Math.random() - generates a random number between 0  and 1 -- > (0 , 0.9)

console.log(Math.random()); // Output: a random number between 0 and 1

// generate number between 0  to 100

let RandomNumber = Math.random()*100  // 0 -- 100.99
console.log(RandomNumber); // Output: a random number between 0 and 100.99

console.log(Math.floor(RandomNumber)-1); // Output: a random integer between 0 and 100

// incusive 0 and exclusive 100

// inculsive  or betwween 0 and 100 --> 0 -99

// exculsive --> 0- 100
console.log(Math.floor(RandomNumber)); 

// write a program to genrate a roll of a single die

// 1-6 
// minimum 1
// maximum 6

 let dieRoll = (Math.floor(Math.random()*6)+1)  //0-0.9   --> 0 -5.999

 console.log(dieRoll) 

// min -- 0.999 --> 1
// max 5.999-->6













