type Address = {
    street: string;
    city: string;
    country: string;
};

type Person = {
    name: string;
    age: number;
    isStudent: boolean;
    // address: {
    //     street: string;
    //     city: string;
    //     country: string;
    // };
    address: Address;
};

let person: Person = {
    name: 'Atharva',
    age: 21,
    isStudent: true,
    address: {
        street: '123',
        city: 'Any',
        country: 'Any',
    },
};

// TS warns us
// let person2: Person = {
//     name: 'ABC',
//     age: 20,
//     isStudent: true,
// };
