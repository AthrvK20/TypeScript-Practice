// Level 15: Discriminated Unions

// Exercise 54. Write the Success, Failure, and Result types above, plus handle.
// Then:
// try result.data outside the if and read the error
// try creating { status: "success", message: "oops" } as a Result and read the error

type Success = { status: 'success'; data: string };
type Failure = { status: 'error'; message: string };

type Result = Success | Failure;

function handle(result: Result): string {
    // return result.data // Error: Property 'data' does not exist on type 'Result'. //   Property 'data' does not exist on type 'Failure'.

    if (result.status === 'success') return result.data;

    return result.message;
}

const success: Success = { status: 'success', message: 'oops' }; // Error: Object literal may only specify known properties, and 'message' does not exist in type 'Success'.

// Exercise 55. Model shapes with a discriminated union:
export type Shape =
    | { kind: 'circle'; radius: number }
    | { kind: 'square'; size: number }
    | { kind: 'rectangle'; width: number; height: number }
    // | { kind: 'triangle'; height: number; base: number }; // for Exercise 56

// Write area(shape: Shape): number using if checks on kind.
// Test it with one of each shape.

function area(shape: Shape): number {
    if (shape.kind === 'circle') {
        return +(Math.PI * Math.pow(shape.radius, 2)).toFixed(2);
    }
    if (shape.kind === 'square') {
        return +Math.pow(shape.size, 2).toFixed(2);
    }
    return +(shape.width * shape.height).toFixed(2);
}

console.log(area({ kind: 'circle', radius: 12 }));
console.log(area({ kind: 'square', size: 12 }));
console.log(area({ kind: 'rectangle', height: 12, width: 12 }));

// Exercise 56. Rewrite area using a switch (shape.kind) statement instead.
// Then add a fourth shape, { kind: "triangle"; base: number; height: number },
// to the union, and look at what happens to your area function.
// Tell me what you notice, and why you think that might be useful.
// (Remember the never hover from Exercise 11?
// It's related, and we'll look at it properly next.)

function Area(shape: Shape): number {
    switch (shape.kind) {
        case 'circle':
            return +(Math.PI * Math.pow(shape.radius, 2)).toFixed(2);

        case 'square':
            return +Math.pow(shape.size, 2).toFixed(2);

        case 'rectangle':
            return +(shape.width * shape.height).toFixed(2);

        // case 'triangle':
        //     return +(0.5 * shape.height * shape.base).toFixed(2);

        default:
            return 0;
    }
}

// after adding kind: triangle to the union, in the Area function, i noticed there was no error, and it was because of default case, it returned 0 for every other case which did not satisfy the ones before it
// if i remove default part then: i can see the errors, but they dont say 'never' anywhere