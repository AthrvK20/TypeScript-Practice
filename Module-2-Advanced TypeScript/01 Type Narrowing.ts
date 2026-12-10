// ==========================================
// TYPESCRIPT TYPE NARROWING CHEAT SHEET
// ==========================================

// 1. typeof Guard (Primitives)
function checkPrimitive(val: string | number) {
  if (typeof val === "string") {
    return val.trim(); // narrowed to string
  }
  return val.toFixed(2); // narrowed to number
}

// 2. Truthiness & Equality (null / undefined)
function checkNullish(val?: string | null) {
  if (val != null) {
    // excludes both null and undefined (keeps "" if empty)
    console.log(val.toUpperCase());
  }
}

// 3. 'in' Operator (Object properties)
type Fish = { swim: () => void };
type Bird = { fly: () => void };

function move(animal: Fish | Bird) {
  if ("swim" in animal) {
    animal.swim(); // narrowed to Fish
  } else {
    animal.fly(); // narrowed to Bird
  }
}

// 4. instanceof Guard (Class instances)
function checkDate(input: Date | string) {
  if (input instanceof Date) {
    console.log(input.toISOString()); // narrowed to Date
  }
}

// 5. Discriminated Unions (Shared literal property)
type ApiResponse =
  | { status: "ok"; data: string }
  | { status: "err"; message: string };

function handleResponse(res: ApiResponse) {
  if (res.status === "ok") {
    console.log(res.data);
  } else {
    console.log(res.message);
  }
}

// 6. User-Defined Type Predicate (param is Type)
const isString = (x: unknown): x is string => typeof x === "string";

function processUnknown(x: unknown) {
  if (isString(x)) {
    console.log(x.length); // narrowed to string
  }
}

// 7. Assertion Function (asserts param is Type)
function assertDefined<T>(val: T): asserts val is NonNullable<T> {
  if (val == null) throw new Error("Value must be defined");
}

// 8. Exhaustiveness Check (never)
type Shape = { kind: "circle"; radius: number } | { kind: "square"; side: number };

function getArea(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "square":
      return shape.side ** 2;
    default:
      const _exhaustive: never = shape; // Errors if a new Shape is added
      return _exhaustive;
  }
}
