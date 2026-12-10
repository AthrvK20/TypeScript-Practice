// Example 1

type UserRole = 'guest' | 'member' | 'admin';

let userRole1: UserRole = 'guest';
let userRole2: UserRole = 'member';
let userRole3: UserRole = 'admin';
let userRole4: UserRole = 'abc';

// Example 2
type User = {
    username: string;
    role: 'guest' | 'member' | 'admin';
};

// Example 3
// defines a union type for a variable that can hold either a string or a number
let value: string | number;
