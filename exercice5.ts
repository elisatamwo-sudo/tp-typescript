const users = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 15 },
  { name: "Charlie", age: 30 },
  { name: "Diana", age: 17 },
];


const adult = users.find(u => u.age >= 18);
console.log(adult); 
console.log(users.some(u => u.age  >= 18));
console.log(users.every(u => u.age >= 10));



