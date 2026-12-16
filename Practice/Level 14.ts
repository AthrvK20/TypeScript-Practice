// Level 14: Practice with K

function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
    return obj[key];
}

// Exercise 50. Predict the type of each result, then hover to check:
const user = { name: 'A', age: 21, active: true };
const r1 = getProp(user, 'name');
const r2 = getProp(user, 'active');
console.log({ r1, r2 });
/*
    Prediction:
    r1: 'A'
    r2: true

    result:
    r1: string
    r2: boolean

    i ran console.log and it is printing what i expected.
    hovering over r1, and r2 showed string and boolean, which i know is because, its their type
    ohh wait, you asked me the types, i thought you are asking me the outputs, my bad
    but i knew what will be the types
*/

// Exercise 51. Try getProp(user, "email") and read the error.
// Is it flagging the same root cause as in Exercise 47?
getProp(user, 'email'); // Error: Argument of type '"email"' is not assignable to parameter of type '"name" | "age" | "active"'.

// Exercise 52. Write pluck<T, K extends keyof T>(items: T[], key: K): T[K][],
// which returns the given property from every item in the array.
// Test it on an array of three users and hover over the result type.
// Why is the return type T[K][] and not T[K]?

function pluck<T, K extends keyof T>(items: T[], key: K): T[K][] {
    return items.map<T[K]>((item: T): T[K] => {
        return item[key];
    });
}

const users = [
    { name: 'A', age: 21 },
    { name: 'B', age: 25 },
    { name: 'C', age: 30 },
];

console.log(pluck(users, 'name'));
console.log(pluck(users, 'age'));

// >Explain in your own words why the return type has [] on the end.
// because T is the type of one object, K is the union of typed T, so T[K] is the type of particular property of, it can be something like 'string' and we are returning an array of string so we need to write string[], i.e. T[K][]

// Exercise 53. Now that K has come up twice, redo Exercise 49
// in one or two sentences. This time answer "what does K remember,
// and why does that matter for the return type?"

// K is the type of second parameter
// first it checks if the union contains the type of argument being passed

// The value 'age' goes into the parameter key. That's the runtime part. Inside the function, key holds the string "age".
// The type "age" goes into K. That's the compile-time part. K doesn't hold a value, it holds the type of what you passed.

// So K "remembers" the literal type "age". Then T[K] becomes T["age"], which is number. Without K, TypeScript would only know the parameter's wide type and forget which key you picked.
