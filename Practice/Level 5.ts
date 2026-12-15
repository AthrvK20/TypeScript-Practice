// Level 5: Extending, readonly, and function types

// Exercise 13. Fix describeBook so that it mentions the ISBN
// only if there is one, and otherwise leaves that sentence out.
// Test with both book1 and book2.
interface Book {
    title: string;
    author: string;
    pages: number;
    isbn?: string;
}
function describeBook1(book: Book): string {
    return `The Book ${book.title} is written by ${book.author}. It has total of ${book.pages} pages. ${book.isbn ? book.isbn + ' is the isbn of the book.' : ''}`;
}

// Exercise 14. Create an interface Ebook that extends Book and
// adds fileSizeMB: number. Then create the same thing as a type
// alias Ebook2 using &. Make one object of each and confirm
// describeBook accepts them.

interface Ebook extends Book {
    fileSizeMB: number;
}

type Ebook2 = Book & {
    fileSizeMB: number;
};

const ebook: Ebook = {
    title: 'A',
    author: 'A',
    pages: 123,
    fileSizeMB: 24,
};

const ebook1: Ebook2 = {
    title: 'B',
    author: 'B',
    pages: 120,
    fileSizeMB: 26,
};

// console.log(describeBook1(ebook));
// console.log(describeBook1(ebook1));

// Exercise 15. Add readonly to the title property of Book.
// Try changing book1.title and read the error. Then declare
// const nums: readonly number[] = [1, 2, 3] and try nums.push(4).
// What do you notice about readonly versus const?

interface Book1 {
    readonly title: string;
    author: string;
    pages: number;
    isbn?: string;
}

const book: Book1 = {
    title: 'A',
    author: 'A',
    pages: 123,
    isbn: 'isbn',
};

// book.title = 'New A'; // Cannot assign to 'title' because it is a read-only property.

const nums: readonly number[] = [1, 2, 3];
// nums.push(4); // Property 'push' does not exist on type 'readonly number[]'.

// Exercise 16. Write a type alias for a function:
// type Operation = (a: number, b: number) => number;.
// Create multiply and subtract functions that fit it.
// Then write calculate(a: number, b: number, op: Operation): number
// that calls op, and use it with both.

type Operation = (a: number, b: number) => number;

const multiply: Operation = (a, b) => a * b;
const subtract: Operation = (a, b) => a - b;

function calculate(a: number, b: number, op: Operation): number {
    return op(a, b);
}

console.log(calculate(6, 3, multiply));
console.log(calculate(6, 3, subtract));
