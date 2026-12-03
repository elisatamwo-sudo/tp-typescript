const users = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 15 },
  { name: "Charlie", age: 30 },
  { name: "Diana", age: 17 },
];

const sorted = [...users].sort((a, b) => a.age - b.age);
const youngest2 = sorted.slice(0, 2);

console.log(sorted);   // Bob (15), Diana (17), Alice (25), Charlie (30)
console.log(youngest2); // Bob (15), Diana (17)
console.log(users);    // l'ordre d'origine n'a pas changé


