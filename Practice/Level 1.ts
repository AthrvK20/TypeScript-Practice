// Exercise 1. Declare three variables with explicit types:
let firstName: string = 'A';
let age: number = 21;
let isLearning: boolean = true;

// Exercise 2. Now break it on purpose. Take the variables from 
// Exercise 1 and try to assign a string to age, like age = "twenty". 

// age = 'twenty-one'


// Exercise 3. Write a function called add that takes two numbers and 
// returns their sum. Annotate both the parameters and the return type.

function add(x: number, y: number): number {
    return x + y
}