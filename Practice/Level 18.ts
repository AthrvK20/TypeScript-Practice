// Level 18: Async code

// ---------- Exercise 63 ----------
// Fix: annotate the return type. TypeScript can't work out T from
// resolve('done') buried inside the callback, so without this it falls
// back to Promise<unknown>.
function delay(ms: number): Promise<string> {
    return new Promise((resolve) => setTimeout(() => resolve('done'), ms));
}

async function run() {
    const result = await delay(500); // result: string
    return result;
}
// delay(500)  -> Promise<string>
// result      -> string
// run()       -> Promise<string>
// An async function ALWAYS wraps its return value in a Promise,
// so `return result` (a string) comes out as Promise<string>.

// ---------- Exercise 64 ----------
interface User {
    id: number;
    name: string;
    email: string;
}

// Type guard: same pattern as parseAge from Exercise 61.
// Check it's an object, rule out null, then check each field exists
// AND has the right type.
function isUser(value: unknown): value is User {
    return (
        typeof value === 'object' &&
        value !== null &&
        'id' in value &&
        typeof value.id === 'number' &&
        'name' in value &&
        typeof value.name === 'string' &&
        'email' in value &&
        typeof value.email === 'string'
    );
}

async function getUser(id: number): Promise<User> {
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);

    // res.json() returns Promise<any>, which would slip past the compiler
    // as a "User" with no checks. Store it as unknown and verify it instead.
    const data: unknown = await res.json();

    if (!isUser(data)) throw new Error('Invalid user data');

    return data; // narrowed to User
}

// ---------- Exercise 65 ----------
// Fix: this code used to be INSIDE getUser, so getUser called itself
// forever. It now lives in its own function.
async function main() {
    try {
        const user = await getUser(1);
        console.log(user.name);
    } catch (error) {
        // Under strict, `error` is unknown, so narrow it before using it.
        if (error instanceof Error) {
            console.log(error.message);
        }
    }

    // Hover: Promise<[User, User]>
    // await gives the actual value: [User, User]
    const both = await Promise.all([getUser(1), getUser(2)]);
    console.log(both[0].name, both[1].name);
}

main();
