// ==========================================
// 1. Basic Generic Function (Single Type <T>)
// ==========================================
function wrapInArray<T>(item: T): T[] {
  return [item];
}

const numberList = wrapInArray(42);
const wordList = wrapInArray("hello");
const flagList = wrapInArray(true);

console.log("1. Wrapped items:", numberList, wordList, flagList);

// ==========================================
// 2. Multiple Placeholders (<A, B>)
// ==========================================
function makePair<A, B>(first: A, second: B): [A, B] {
  return [first, second];
}

const userAge = makePair("Aarav", 25);
const itemStock = makePair(101, true);

console.log("2. Pairs:", userAge, itemStock);

// ==========================================
// 3. Generic Function with a Simple 'type'
// ==========================================
type Box<T> = {
  value: T;
  label: string;
};

function createBox<T>(value: T, label: string): Box<T> {
  return { value, label };
}

const scoreBox = createBox(100, "High Score");
const cityBox = createBox("Nagpur", "Location");

console.log("3. Boxes:", scoreBox, cityBox);
console.log("   Score value + 50:", scoreBox.value + 50);
console.log("   City uppercase:", cityBox.value.toUpperCase());
