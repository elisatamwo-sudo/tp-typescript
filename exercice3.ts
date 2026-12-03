function applyNTimes(f: (x: number) => number, n: number, x: number): number {
  let valeur =x ;
  for (let i = 0 ; i < n ; i++){
    valeur = f(valeur);
  }
  return valeur; 
}
const double = (x: number) => x * 2;

console.log(applyNTimes(double, 3, 1)); 

