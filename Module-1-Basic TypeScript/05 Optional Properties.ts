type Address = {
    street: string;
    city: string;
    country: string;
};

type Person = {
    name: string;
    age: number;
    isStudent: boolean;
    address?: Address; // Question Mark Makes the property optional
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

let person2: Person = {
    name: 'ABC',
    age: 20,
    isStudent: true,
    address: {
        street: '123',
        city: 'Any',
        country: 'Any',
    },
};
