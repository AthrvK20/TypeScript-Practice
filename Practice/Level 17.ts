// Level 17: any, unknown, and strict

// Exercise 60. Compare these:
let a: any = 'hello';
// a.toFixed(2); // does it compile? does it run? // it compiles, but it will throw the JS error, because in JS strings does not have any property called toFixed(). but it will compile because in here we have given the type 'any' to variable 'a'

let u: unknown = 'hello';
// u.toFixed(2); // does it compile? // it wont compile, because in TS, whenever a variable or anything have a type of unknown, you first need to type narrow them, then only you can modify or use it

// Write down what happens in each case.
// Based on that, what's the difference between any and unknown?
// (Hint: think about what each one does to type checking.)

// Exercise 61. JSON.parse returns any. Write a
// function parseAge(json: string): number that parses '{"age": 21}'
//  and returns the age. First do it by trusting the any.
// Then rewrite it so the parsed value is stored as unknown,
// and use typeof, in, and a check on null to safely read age.
// Return -1 if it isn't valid. Why does the second version
// protect you better if the JSON turns out to be '{"name": "A"}'?

function parseAge(json: string): number {
    // const res: any = JSON.parse(json);
    // return res.age;

    const resUnk: unknown = JSON.parse(json);
    if (
        typeof resUnk === 'object' &&
        resUnk !== null &&
        'age' in resUnk &&
        typeof resUnk.age === 'number' &&
        !isNaN(resUnk.age)
    ) {
        return resUnk.age;
    } else {
        return -1;
    }
}

console.log(parseAge('{ "age": 21 }')); // 21
console.log(parseAge('null')); // -1

// Exercise 62. Open the Playground's TS Config menu and make sure strict is on.
// Then try this:
function shout(text: string) {
    return text.toUpperCase();
}
shout(null); // Error: Argument of type 'null' is not assignable to parameter of type 'string'.
/*
Without Strict Mode:
[ERR]: "Executed JavaScript Failed:" 
[ERR]: can't access property "toUpperCase", text is null 
Error: Argument of type 'null' is not assignable to parameter of type 'string'.

With Strict Mode:
[ERR]: "Executed JavaScript Failed:" 
[ERR]: can't access property "toUpperCase", text is null 
Error: Argument of type 'null' is not assignable to parameter of type 'string'.
*/
