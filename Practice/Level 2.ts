// Exercise 4. Declare an array called scores that holds
// only numbers. Then try to .push("high") onto it and
// read the error.

const scores: number[] = [90, 98, 96, 100];
// scores.push('high'); //Argument of type 'string' is not assignable to parameter of type 'number'.

// Exercise 5. Create an object called user with the
// properties username (string), age (number), and
// isAdmin (boolean). Give the object an explicit type
// annotation, rather than letting TypeScript infer it.
// Then try to read user.email and see what happens.

const user: { username: string; age: number; isAdmin: boolean } = {
    username: 'A',
    age: 21,
    isAdmin: true,
};
// console.log(user.email); // Property 'email' does not exist on type '{ username: string; age: number; isAdmin: boolean; }'

// Exercise 6. Write a function greet that takes a
// name (string) and returns a greeting like "Hello, A!".
// Then make a second version, greetOptional, where name is optional.
// If no name is passed, it should return "Hello, stranger!".

function greet(name: string): string {
    return `Hello, ${name}!`;
}

function greetOptional(name?: string): string {
    return `Hello, ${name ?? 'stranger'}!`;
}
