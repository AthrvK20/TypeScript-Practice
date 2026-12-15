// Level 6: Generics (the first steps)

// Exercise 17. Predict first, then test
const frozen: readonly string[] = ['a', 'b'];
const copy = [...frozen];
copy.push('c');
// [...frozen] is the spread operator (destructuring is const [a, b] = frozen).
// What happens is that spread builds a brand-new array, and TypeScript infers
// the new array's type from the elements. The elements are string, so copy is a
// plain string[], and readonly doesn't carry over. The practical lesson is that
// readonly protects that particular array, and making a copy gives you a fresh,
// mutable array you can change freely. It's also the standard way to "modify" a
// readonly array: copy it, then change the copy.

// Exercise 18. Write a function firstItem that takes an array of numbers
// and returns the first element. Then write a second version that takes
// an array of strings. Notice what's annoying about writing both.

function firstItem(numbers: number[]): number {
    return numbers[0];
}

function firstItem1(strings: string[]): string {
    return strings[0];
}

// Exercise 19. Don't write code yet. Look at the two functions from
// Exercise 18 and tell me in your own words: what is different between them,
// and what is the same? This sets up the next idea, so a rough answer is fine.

// the logic is identical, and only the types differ. Two small notes:
// The names firstItem and firstItem1 work, but the numbering is a sign of the very problem we're about to solve.
// Try firstItem([]) and think about what it returns at runtime. The type says number, but the array is empty, so you'd actually get undefined. That's the same "types don't guarantee behavior" lesson from Exercise 12. We'll come back to it.
