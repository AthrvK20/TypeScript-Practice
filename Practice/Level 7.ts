// Level 7: Making generics more precise

import { wrapInArray } from './Level 6.2';

// Exercise 23. Remember firstItem([]) from earlier, where the type says one
// thing and the runtime does another? Fix it. Change firstItem<T> so the return
// type is T | undefined. Then:
// call it on an array of numbers and try .toFixed(2) on the result directly,
// then read the error
// fix that with a check, using what you learned about narrowing

// theres an error here, please help me fix that
function firstItem<T>(items: T[]): T | undefined {
    return items[0];
}

const result = firstItem([1, 2, 3]);
// result.toFixed(2);  // error: 'result' is possibly 'undefined'

if (result !== undefined) {
    console.log(result.toFixed(2)); // fine, narrowed to number
}

// Exercise 24. So far TypeScript has inferred T, but you can also state it
// yourself with angle brackets
// Try wrapInArray<string>(5) and read the error. Then explain in your own words
// why this is an error. What did you tell TypeScript, and what did you pass?
const x = wrapInArray<string>('hi');
// const y = wrapInArray<string>(5); // Argument of type 'number' is not assignable to parameter of type 'string'.
// here i am telling typescript that i am passing a string, but instead i passed an number, which can be type related error
// it's less "a type-related error" and more "the argument doesn't match the type you declared."

// Exercise 25. A generic function can have more than one type parameter. Write this:
function pair<A, B>(first: A, second: B): [A, B] {
    return [first, second];
}
// The return type [A, B] is a tuple: an array with a fixed length where each
// position has its own type. Call pair("age", 21) and hover over the result.
// Then try writing const p: [string, number] = [21, "age"] and read the error.
// How is a tuple different from (string | number)[]?
pair('age', 21);

const p: [string, number] = [21, 'age'];
const p: [string, number] = ['age', 21];
// In a tuple, each position has its own type. 21 is in position 0, which must be a string, so that fails.

// Exercise 26. Break something on purpose:
// Read the error. Then tell me why you think TypeScript complains,
// using what you know about how it treats string | number in Exercise 8.
// We'll fix it in the next round with a new tool.
function getLength<T>(value: T): number {
    return value.length; // Property 'length' does not exist on type 'T'.
}
// it complaints because T can be of any type, it can be string, number, array, object, or anything, and numbers or object doesnt have any property called length, and ts is protecting us by warning about potential error

// Exercise 27. To fix getLength, you can tell TypeScript that T must have
// a length property:
function getLength2<T extends { length: number }>(value: T): number {
    return value.length;
}
getLength2('hello');
getLength2([1, 2, 3, 4]);
// getLength2(42); // Argument of type 'number' is not assignable to parameter of type '{ length: number; }'.
