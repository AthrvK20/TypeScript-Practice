// Level 13: Connecting inputs to outputs

import type { Book } from './Level 4';
import { book1 } from './Level 4';

function getField<K extends keyof Book>(book: Book, key: K): Book[K] {
    return book[key];
}
// K extends keyof Book is a constraint, like T extends { length: number }.
// It means "K can be any type that fits in keyof Book."
// A literal like "title" qualifies.
// key: K means the parameter's type is whatever K gets worked out to be.
// Book[K] is an indexed access type (Exercise 43),
// but with the placeholder K instead of a fixed key.

// Exercise 46. Put this in the Playground.
// Hover over the results of getField(book1, "title"), getField(book1, "pages"),
// and getField(book1, "isbn"). What types do you see, and
// how does that differ from Exercise 44?

console.log(getField(book1, 'title')); // string
console.log(getField(book1, 'pages')); // number
console.log(getField(book1, 'isbn')); // string | undefined
// return type of getField in ex 44 is string | number | undefined. but in this one, the return type is Book[K]

// Exercise 47. Try getField(book1, "nope") again.
// Is the error message different from before? Describe what you notice.
getField(book1, 'nope'); // Error: Argument of type '"nope"' is not assignable to parameter of type 'keyof Book'.

// Exercise 48. Make it work for any object, not only books:
function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
    return obj[key];
}
// Call it with book1 and with a different object you create,
// like { name: "A", age: 21 }. Note that K depends on T here,
// since the allowed keys come from whichever object you pass.
// Hover over a few results.
console.log(getProp(book1, 'title')); // A
console.log(getProp({ name: 'A', age: 21 }, 'age')); // 21

// T comes from the first argument. The object is { name: string; age: number }, so T becomes that type.
// The constraint is computed. keyof T is now "name" | "age". So K must be one of those two.
// K comes from the second argument. You passed 'age', so K becomes the literal type "age", not just string. It's accepted because "age" is in the allowed union.
// The return type is filled in. T[K] becomes { name: string; age: number }["age"], which is number, by the same indexed access you used in Exercise 43.

// Exercise 49. In your own words: why does getProp know that getProp(user, "age") is a number,
// while getField from Exercise 44 couldn't?
// What did the generic K carry along that a plain keyof Book parameter didn't?
/*
My own words:
Parameters: (obj: T, key: K)
Arguments: (user, "age")
so obj becomes user, and T becomes the type of user
and K is 'K extends keyof T' so, K first extracts the keys of the obj, which is user in this case
then when we call with 'age', key becomes 'age', it checkes in the union if the key 'age' is in there, if yes, it proceeds, if no it shows error
*/
// K doesn't extract the keys. keyof T does that, producing the union. K is the placeholder that gets filled in with the specific key you passed.
// You didn't answer the main question: what did K carry along that key: keyof Book didn't? It remembers which key was passed. A parameter typed keyof Book only says "one of these four keys," and after the check it forgets which one. K is locked to "age" for that call, and the return type T[K] uses it. That's how the input and output types get connected.
