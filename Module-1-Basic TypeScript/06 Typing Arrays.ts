const ages: number[] = [20, 21, 22];

ages.push(23);
// ages.push('23')
// ages.push(true)

// Example

type Person = {
    name: string;
    age: number;
    isStudent: boolean;
};

let person1: Person = {
    name: 'Joe',
    age: 42,
    isStudent: true,
};

let person2: Person = {
    name: 'Jill',
    age: 66,
    isStudent: false,
};

let people: Person[] = [person1, person2];

// Example:
// define an array of objects, where each object contains a string property name and a number property age
Array<{name: string, age: number}>