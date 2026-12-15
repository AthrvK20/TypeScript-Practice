// Level 4: Type aliases, literal types, and interfaces

// Exercise 10. Create a type alias ID for string | number,
// then rewrite printId to use it. Then create a type alias
// Point for an object with x: number and y: number, and
// write a function distanceFromOrigin(p: Point): number.
// (Hint: Math.sqrt and ** or Math.pow.)

type Id = string | number;
type Point = {
    x: number;
    y: number;
};

function printID(id: Id): void {
    if (typeof id === 'string') {
        console.log(id.toUpperCase());
        return;
    }
    if (typeof id === 'number' && !isNaN(id)) {
        console.log(id.toFixed(2));
        return;
    }

    console.log('Invalid id');
    return;
}

function distanceFromOrigin(p: Point): number {
    return Math.sqrt(Math.pow(p.x, 2) + Math.pow(p.y, 2));
}

// Exercise 11. A literal type is a type that is one exact value. Try this:
let direction: 'up' | 'down' | 'left' | 'right' = 'up';
// Then try assigning "diagonal" and read the error. After that, write a
// function move(dir: "up" | "down" | "left" | "right"): string that
// returns something different for each direction.

// direction = 'diagonal'; // Type '"diagonal"' is not assignable to type '"up" | "down" | "left" | "right"'.

function move(dir: 'up' | 'down' | 'left' | 'right'): string {
    if (dir === 'up') return 'North';
    if (dir === 'down') return 'South';
    if (dir === 'right') return 'East';
    if (dir === 'left') return 'West';
    return 'Invalid Direction';
}

// Exercise 12. Create an interface called Book with title (string),
// author (string), and pages (number), plus an optional isbn (string).
// Make two book objects, one with an isbn and one without.
// Then write a function describeBook(book: Book): string.

export interface Book {
    title: string;
    author: string;
    pages: number;
    isbn?: string;
}

export const book1: Book = {
    title: 'A',
    author: 'A',
    pages: 123,
};

export const book2: Book = {
    title: 'B',
    author: 'B',
    pages: 124,
    isbn: 'ISBN',
};

function describeBook(book: Book): string {
    return `The Book ${book.title} is written by ${book.author}. It has total of ${book.pages} pages. ${book.isbn ? book.isbn + ' is the isbn of the book.' : ''}`;
}

console.log(describeBook(book1));
