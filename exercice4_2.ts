 function sum(numbers: number[]): number {
  return numbers.reduce((acc, x) => acc + x, 0);
}

function average(numbers: number[]): number {
  return sum(numbers) / numbers.length;
}

function product(numbers: number[]): number {
  return numbers.reduce((acc, x) => acc * x, 1);
}

const numbers = [1, 2, 3, 4];

console.log(sum(numbers));      // 10
console.log(average(numbers));  // 2.5
console.log(product(numbers));  // 24


