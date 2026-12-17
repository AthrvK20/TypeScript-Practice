// Level 19: Classes and enums

// Exercise 66. Write a BankAccount class:
// Create an account, call deposit, and log the balance.
// Then try new BankAccount("A") and read the error.
// A class name works as a type too, so declare
// const acc: BankAccount = ... and hover over it.

class BankAccount {
    readonly owner: string;
    private balance: number;

    constructor(owner: string, balance: number) {
        this.owner = owner;
        this.balance = balance;
    }

    deposit(amount: number) {
        this.balance += amount;
    }

    getBalance(): number {
        return this.balance;
    }
}

const account: BankAccount = new BankAccount('A', 1234);
account.deposit(100);
console.log(account);

// const acc2 = new BankAccount('A') // Error: Expected 2 arguments, but got 1.

// Exercise 67. TypeScript adds
// access modifiers: public (the default), private, and readonly.
// Change your class so balance is private and owner is readonly.
// Then try acc.balance = 1000 and acc.owner = "B" from outside
// and read both errors. Add a getBalance(): number method so
// outside code can still read the balance. Why would you want
// balance to be private?

const acc: BankAccount = new BankAccount('B', 1000);
// acc.balance = 2000; // Error: Property 'balance' is private and only accessible within class 'BankAccount'.
// acc.owner = 'C'; // Error: Cannot assign to 'owner' because it is a read-only property.
console.log(acc.getBalance());

// we want balance to be private, because if it stays public, anyone with internet access and knowledge could modify the balance of anyone's account
// with it being private, no one have access to this property, it can only be partially accessed using the getBalance() function, which only returns the balance, and doesnt do anything else

// Exercise 68. There's a shorthand called parameter properties:
class Point {
    constructor(
        public x: number,
        public y: number,
    ) {}
}

// Rewrite BankAccount's constructor using it, with private balance
// and readonly owner. Compare the two versions: what did the
// shorthand save you from writing?

class BankAccount2 {
    constructor(
        readonly owner: string,
        private balance: number,
    ) {}

    deposit(amount: number) {
        this.balance += amount;
    }

    getBalance(): number {
        return this.balance;
    }
}

const newAcc = new BankAccount2('A', 123657);
console.log(newAcc.getBalance());
newAcc.deposit(1000);
console.log(newAcc.getBalance());

// The shorthand saves you three things: the field declarations, the parameter names repeated in the constructor, and the this.x = x assignments.

// Exercise 69. An enum is a named set of constants:
enum Direction {
    Up,
    Down,
    Left,
    Right,
}

function move(dir: Direction): string {
    if (dir === Direction.Up) return 'North';
    if (dir === Direction.Down) return 'South';
    if (dir === Direction.Right) return 'East';
    if (dir === Direction.Left) return 'West';
    return 'Invalid Direction';
}

move(Direction.Up);
move(Direction.Down);
move(Direction.Right);
move(Direction.Left);

enum Dir {
    Up = 'UP',
    Down = 'DOWN',
    Left = 'LEFT',
    Right = 'RIGHT',
}

function move2(dir: Dir): string {
    if (dir === Dir.Up) return 'North';
    if (dir === Dir.Down) return 'South';
    if (dir === Dir.Right) return 'East';
    if (dir === Dir.Left) return 'West';
    return 'Invalid Direction';
}

move2(Dir.Up);
move2(Dir.Down);
move2(Dir.Right);
move2(Dir.Left);
