// Level 6, continued: generics

import { book1, book2 } from './Level 4';

// Exercise 20. Put the generic firstItem in the Playground and
// hover over a and b to confirm their types. Then call it with
// an array of Book objects (you can reuse your book1 and book2)
// and check what type comes back.

function firstItem<T>(itmes: T[]): T {
    return itmes[0];
}

const a = firstItem([1, 2, 3]); // a is number
const b = firstItem(['x', 'y']); // b is string
const c = firstItem([book1, book2]); // c is Book
// console.log({ a, b, c });

// Exercise 21. In your own words, what do you think T is doing in firstItem<T>?
// How is it similar to a regular function parameter like numbers, and how is it
// different? A rough answer is fine.

// Exercise 22. Write a generic function lastItem<T> that returns the last element
// of an array. Then write a generic function wrapInArray<T>(value: T): T[] that
// takes any single value and returns it inside an array, like wrapInArray(5)
// returning [5]. Hover over the results for wrapInArray(5) and wrapInArray("hi")
// and tell me what types you see.

function lastItem<T>(items: T[]): T {
    return items[items.length - 1];
}

export function wrapInArray<T>(item: T): T[] {
    return [item];
}

wrapInArray(5); // function wrapInArray<number>(item: number): number[]
wrapInArray('hi'); // function wrapInArray<string>(item: string): string[]
