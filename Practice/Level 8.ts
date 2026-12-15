// Level 8: Constraints in practice

// Exercise 28. Write a function longest<T extends { length: number }>(a: T, b: T): T
// that returns whichever argument has the greater length. Test it with two arrays,
// then with two strings. Then try longest([1, 2], "abc") and read the error.
// Why does that fail, when both arguments have a length?

function longest<T extends { length: number }>(a: T, b: T): T {
    return a.length >= b.length ? a : b;
}

console.log(longest([1, 2, 3, 4], [1, 2]));
console.log(longest('hello', 'hi'));
console.log(longest([1, 2], 'abc')); // Error: Argument of type 'number[]' is not assignable to parameter of type '"abc"'.
// this one fails because the function longest takes only 1 type T and the type of both parameters a, and b is same, and we are passing parameters of 2 different types.

// Exercise 29. Create an interface HasName { name: string }.
// Write a generic function greetAll<T extends HasName>(items: T[]): string[]
// that returns a greeting for each item's name. Call it with an array of objects
// that have name plus other properties (like age). Does it accept them? Why?

interface HasName {
    name: string;
}

function greetAll<T extends HasName>(items: T[]): string[] {
    return items.map((item: T): string => {
        return `Hello, ${item.name}`;
    });
}

console.log(greetAll([{ name: 'A' }, { name: 'B', age: 23 }]));
console.log(greetAll([{ name: 'A' }, { name: 'B', age: 23 }, { age: 22 }])); // Object literal may only specify known properties, and 'age' does not exist in type 'HasName'.
// it accepts them because each object in the array have a property named 'name', and thats the only requirement for the object.
// the second console.log() will not compile because the third object doesn't have the property name




// Exercise 30. Predict first: what happens if you call 
// greetAll([{ username: "A" }]) // ? Then test it and read the error.
// Prediction: it will not compile and will give an error, because it doesnt have a property called name.