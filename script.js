const prompt = require('prompt-sync')();
console.log("Ingresa los numeros: \n");
const lista = new Array(3);
lista[0] = Number (prompt('Primer numero:'));
lista[1] = Number (prompt('Segundo numero:'));
lista[2] = Number (prompt('Tercer numero:'));

function ordenamientoBurbuja(arr) {
  const n = arr.length;
  let intercambiado;
  let aux; // Variable auxiliar para guardar el valor temporalmente

  for (let i = 0; i < n - 1; i++) {
    intercambiado = false;

    for (let j = 0; j < n - 1 - i; j++) {
      if (arr[j] > arr[j + 1]) {
        // Intercambio clásico con variable auxiliar
        aux = arr[j];          // 1. Guardamos el valor actual en aux
        arr[j] = arr[j + 1];   // 2. Movemos el siguiente valor a la posición actual
        arr[j + 1] = aux;      // 3. Colocamos el valor guardado en la siguiente posición

        intercambiado = true;
      }
    }

    if (!intercambiado) break;
  }

  return arr;
}

function imprimirInverso(arr) {
  // Empezamos en el último índice y bajamos hasta 0
  for (let i = arr.length - 1; i >= 0; i--) {
    console.log(arr[i]);
  }
}


console.log(`Ordenamiento ascendente: `, ordenamientoBurbuja(lista));
console.log(`Ordenamiento Desendente: `, imprimirInverso(lista));