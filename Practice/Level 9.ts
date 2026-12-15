// Level 9: Generic types and interfaces

// Exercise 31. Write this:
export interface Box<T> {
    value: T;
}
// Create a Box<number> and a Box<string>. Then try assigning
// a string to the value of the Box<number> and read the error.

const boxNum: Box<number> = {
    value: 12,
};

const boxStr: Box<string> = {
    value: 'str',
};

// boxNum.value = 'ABC'; // Type 'string' is not assignable to type 'number'.

// Exercise 32. Write a function unbox<T>(box: Box<T>): T
// that returns the value inside a box. Call it with both of
// your boxes and hover over the results. What do you notice
// about how T gets worked out this time?

function unbox<T>(box: Box<T>): T {
    return box.value;
}

console.log(unbox(boxNum));
console.log(unbox(boxStr));
// the value or type of T is determined by the box we are using to call the function unbox.
// like when we call unbox using the object which has a value of type number, the T becomes the type number, and same for strings, and any other type

// Exercise 33. Create an interface Pair<A, B> with first: A and second: B.
// Make a Pair<string, number> object. How is this similar to the pair function
// from Exercise 25, and how is it different?

interface Pair<A, B> {
    first: A;
    second: B;
}

const pair: Pair<string, number> = {
    first: 'str',
    second: 12,
};
// i think this and pair generic function from exercise 25 are mostly same
// in this one, we are explicitly stating the types, and in exercise 25, the types are determined from the parameters
// The pair function is a value-maker: it runs and produces a tuple, where you access items by position (p[0]).
// The Pair interface is only a description of a shape: it exists only in the type system, and you access items by name (first, second).

// Exercise 34. Remember number[] from Exercise 4?
// There's another way to write it: Array<number>.
// Try declaring const nums: Array<number> = [1, 2, 3].
// In your own words, why do you think the same angle-bracket
// syntax shows up here, and what does that tell you about
// how arrays are defined in TypeScript?
const nums: Array<number> = [1, 2, 3];
// sorry, i dont know how to answer this one.