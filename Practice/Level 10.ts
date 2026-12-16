// Level 10: Reading and writing generic types

import { Box } from './Level 9';
import type { Book } from './Level 4';

// Exercise 35. Declare const boxes: Array<Box<number>> = [...]
// with a few boxes in it. Without running anything, what's the
// type of boxes[0]? What's the type of boxes[0].value? Then check by hovering.

const boxes: Array<Box<number>> = [{ value: 10 }, { value: 21 }, { value: 23 }];

// Prediction:
// type of boxes[0]: Box
// type of boxes[0].value: number

// Actual:
// type of boxes[0]: Box<number>
// type of boxes[0].value: number

// Exercise 36. Create an interface Stack<T> with an items: T[] property,
// a method push(item: T): void, and a method peek(): T | undefined.
// Then build a Stack<string> object by hand with those members.
// Tell me what part, if any, feels awkward.

interface Stack<T> {
    items: T[];
    push: (item: T) => void;
    peek: () => T | undefined;
}

// const stack: Stack<string> = {
//     items: ['A', 'B'],
//     push: (item) => stack.items.push(item),
//     peek: () => stack.items[stack.items.length - 1],
// };
export const stack: Stack<string> = {
    items: ['A', 'B'],
    push(item) {
        this.items.push(item);
    },
    peek() {
        return this.items[this.items.length - 1];
    },
};
// i actually am not sure if it should be stack.items... or this.items, i tried this.items first but it was showing error, so i used stack.items

// Exercise 37. TypeScript ships with built-in generic types.
// Try this with your Book interface:
const draft: Partial<Book> = { title: 'Untitled' };
const locked: Readonly<Book> = { title: 'A', author: 'A', pages: 10 };

locked.pages = 20; // Cannot assign to 'pages' because it is a read-only property.

const b: Book = { title: 'B', pages: 10 }; // Property 'author' is missing in type '{ title: string; pages: number; }' but required in type 'Book'.

// Partial makes all the properties optional, and Readonly make all the properties immutable

// Exercise 38. In your own words, now that you've seen Box<T>, Array<T>,
// and Partial<T>: what does it mean when a type has <something> after its name?
// <something> means we are passing that 'something' type to that interface/type/function/generic
// if we write <number> we will be passing number as the type
// if we write <string> we will be passing string as the type
