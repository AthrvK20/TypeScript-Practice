// Level 11: Building new types from old ones

import { stack } from './Level 10';
import type { Book } from './Level 4';

// Exercise 39. Fix peek in your stack as shown above.
// Then test it: push a third item, call peek(), and
// confirm you get the most recent one.

stack.push('C');
console.log(stack.peek()); // C

// Exercise 40. Try these two built-in utility types on Book:
type BookPreview = Pick<Book, 'title' | 'author'>;
/* type BookPreview = {
    title: string;
    author: string;
}
*/

type BookWithoutIsbn = Omit<Book, 'isbn'>;
/*
type BookWithoutIsbn = {
    title: string;
    author: string;
    pages: number;
}
*/

// Hover over each and write down the resulting shape.
// Then try creating an object that violates each one.
// What do Pick and Omit do, and how are they opposites?

const violateBookPreview: BookPreview = {
    title: 'A',
    author: 'A',
    pages: 10, // Error: Object literal may only specify known properties, and 'pages' does not exist in type 'BookPreview'.
};

const violateBookWithoutIsbn: BookWithoutIsbn = {
    title: 'B',
    author: 'B',
    isbn: 'isbn123', // Error: Object literal may only specify known properties, and 'isbn' does not exist in type 'BookWithoutIsbn'.
};

// Pick: only selected properties can be used
// Omit: Every property except the selected one can be used

// Exercise 41. Notice that "title" | "author" is a union of literal types,
// like your direction type in Exercise 11. Try this:
type Scores = Record<'math' | 'english' | 'art', number>;
// Hover over Scores, then create a Scores object.
// What happens if you leave out "art"? What happens if you add "history"?
/*
Hovering over scores gives:
type Scores = {
 math: number;
 english: number;
 art: number;
}
i expected it to be like first element of the tuple can be either math, or english, or art, and second element can be any number
but after hovering over it, i think, it will be an object, and first ee
*/
// the result is an object, not a tuple. Record<K, V> means "an object with one property for every key in K, each holding a V."

const scores: Scores = {
    math: 90,
    english: 100,
    art: 98, // Error: Property 'art' is missing in type '{ math: number; english: number; }' but required in type 'Scores'.
    // history: 87, // Error: Object literal may only specify known properties, and 'history' does not exist in type 'Scores'.
};

// Exercise 42. Predict first: given type BookKeys = keyof Book,
// what do you think BookKeys is? Then hover to check.
// Tell me what you expected and whether it surprised you.

type BookKeys = keyof Book;

// Prediction: BookKeys will be the keys of the type book: 'title' | 'author' | 'pages' | 'isbn'
// Actual one: type BookKeys = keyof Book
//  i think it didnt output properly
