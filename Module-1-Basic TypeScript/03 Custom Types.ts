// Example 1
// type Food = string;

// let favouriteFood: Food = 'Pizza';

// Example 2
type Person = {
    name: string;
    age: number;
    isStudent: boolean;
};

let person: Person = {
    name: 'Atharva',
    age: 21,
    isStudent: true,
};

// TS warns us:
// let person2: Person = {
//     name: "ABC",
//     age: 20,
//     isstudent: true,
// }