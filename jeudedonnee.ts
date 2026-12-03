

type User = { name: string; age: number; country: string };

const data: User[] = [
  { name: "Alice", age: 25, country: "France" },
  { name: "Bob", age: 15, country: "France" },
  { name: "Charlie", age: 30, country: "Spain" },
  { name: "Diana", age: 22, country: "France" },
];

// 1. Adultes français
const frenchAdults = data.filter(u => u.country === "France" && u.age >= 18);
console.log(frenchAdults); 

// 2. Trier par âge décroissant
const sorted = frenchAdults.sort((a, b) => b.age - a.age);

// 3. Extraire les noms
const names = sorted.map(u => u.name);
console.log(names); 

// 4. Moyenne d'âge
const averageAge = frenchAdults.reduce((acc, u) => acc + u.age, 0) / frenchAdults.length;
console.log(averageAge); 