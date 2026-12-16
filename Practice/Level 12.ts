// Level 12: Looking up types by key

import { book1, type Book } from './Level 4';

// Exercise 43. An indexed access type looks up a property's
// type using square brackets:
// Hover over each. What do you get? Isbn may surprise you,
// so tell me why you think it looks the way it does.
type Title = Book['title']; // string
type Mixed = Book['pages' | 'author']; // string | number. i expected number | string
type Isbn = Book['isbn']; // string | undefined. i was only expecting string, but i guess it makes sense because isbn is optional property

// Exercise 44. Write a function that reads any field of a book:
// Hover over getField and look at its return type.
// Then try getField(book1, "nope") and read the error.
function getField(book: Book, key: keyof Book) {
    return book[key];
}
// function getField(book: Book, key: keyof Book): string | number | undefined

console.log(getField(book1, 'nope')); // Error: Argument of type '"nope"' is not assignable to parameter of type 'keyof Book'.
console.log(getField(book1, 'title'));

// Exercise 45. The return type in Exercise 44 is probably a union of several types.
// Why do you think it's that wide? getField(book1, "title") is surely a string,
// but what does TypeScript know about the call? A rough answer is fine.
// This sets up a generic fix with K extends keyof T next time.

// the return type is string | number | undefined
// i think its that wide because, the type of book is Book, which has 4 properties, and their types are roughly: string, number, and undefined, if the isbn in not given
// and type of key is keyof Book, so they type of key becomes union of the properties of Book: 'title' | 'author | 'pages' | 'isbn'
// getField(book1, 'title'); satisfies the type Book, because the first arguement is book1, which itself have the type Book, and the keys will be satisfied too, and we are passing the argument 'title' which also satisfies the type of 'title' | 'author | 'pages' | 'isbn'
// the parameter is typed key: keyof Book, the whole union of four keys. When the function was declared, TypeScript worked out the return type for any of those keys, so it got the widest answer. At the call site, 'title' is checked against the parameter type, but nothing connects that specific key to the return type. The information that you passed 'title' is lost.