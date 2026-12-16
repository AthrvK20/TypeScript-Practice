// Level 16: The never trick (exhaustiveness checking)

type Shape =
    | { kind: 'circle'; radius: number }
    | { kind: 'square'; size: number }
    | { kind: 'rectangle'; width: number; height: number }
    | { kind: 'triangle'; height: number; base: number };

function assertNever(x: never): never {
    throw new Error('Unhandled case: ' + JSON.stringify(x));
}

// Exercise 57. Put this assertNever version in the Playground.
// Confirm it compiles with 3 shapes. Add triangle to the union without
// a case and paste the error. Then add the correct case (0.5 * base * height).

function area(shape: Shape): number {
    switch (shape.kind) {
        case 'circle':
            return Math.PI * shape.radius ** 2;
        case 'square':
            return shape.size ** 2;
        case 'rectangle':
            return shape.width * shape.height;
        case 'triangle':
            return 0.5 * shape.base * shape.height;
        default:
            return assertNever(shape); // Error: Argument of type '{ kind: "triangle"; height: number; base: number; }' is not assignable to parameter of type 'never'.
    }
}

// Exercise 58. Sometimes there's no shared tag. Use the in operator to narrow:
type Cat = { meow: () => string };
type Dog = { bark: () => string };

function speak(pet: Cat | Dog): string {
    if ('meow' in pet) return pet.meow();
    return pet.bark();
}

const cat: Cat = {
    meow: () => 'Meow!',
};
const dog: Dog = {
    bark: () => 'Bhaw!',
};

console.log(speak(cat));
console.log(speak(dog));

// Exercise 59. For checks TypeScript can't do by itself,
// you can write your own type guard:
function isString(value: unknown): value is string {
    return typeof value === 'string';
}
// The return type value is string tells TypeScript
// "if this returns true, treat value as a string".
// Write a function describe(x: string | number | null) that
// uses isString and prints something different for strings, numbers, and null.
// A guess at why the return type isn't just boolean is fine.

function describe(x: string | number | null) {
    if (isString(x)) {
        console.log(`${x} is a string`);
        return;
    }
    if (typeof x === 'number') {
        console.log(`${x} is a number`);
        return;
    }

    console.log(`${x} is null`);
    return;
}
