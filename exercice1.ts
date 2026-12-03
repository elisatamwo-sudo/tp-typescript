let counter = 0;

function add(a: number, b: number): number {
  return a + b;
}

function increment(): number {
  counter++;
  return counter;
}

// le add est prévisible parce que son résultat ne dépend que de ses paramètres (a,b)
// le increment ne l'est pas Parce que son résultat dépend de counter, une variable qui existe en dehors de la fonction et qui change à chaque appel