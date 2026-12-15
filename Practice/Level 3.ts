// Level 3: Union types and narrowing

// Exercise 7. Declare a variable id that can be either
// a string or a number. Assign it a number, then assign
// it a string. Then try assigning a boolean and read the
// error.

let id: string | number = 21;
id = 'twenty-one';
// id = true; // Type 'boolean' is not assignable to type 'string | number'.

// Exercise 8. Write a function printId that takes a
// parameter of type string | number. Inside, try calling
// id.toUpperCase() directly and see what TypeScript says.
// Then fix it so that:
// if id is a string, it prints the uppercase version
// if id is a number, it prints the number with 2 decimal places (hint: .toFixed(2))

function printId(ID: string | number): void {
    // ID.toUpperCase() // Property 'toUpperCase' does not exist on type 'string | number'. Property 'toUpperCase' does not exist on type 'number'.

    if (typeof ID === 'string') {
        console.log(ID.toUpperCase());
        return;
    }
    if (typeof ID === 'number' && !isNaN(ID)) {
        console.log(ID.toFixed(2));
        return;
    }

    console.log('Invalid id');
    return
}
