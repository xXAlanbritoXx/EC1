// Fase 2, punto 1: Función tradicional vs. Arrow Function
// Función tradicional
function sumar(a, b) {
  return a + b;
}
console.log("Suma tradicional:", sumar(3, 4));

// Arrow Function
const sumarArrow = (a, b) => a + b;
console.log("Suma con arrow:", sumarArrow(3, 4));


// Fase 2, punto 2: Arrow Function con un solo parámetro
const cuadrado = x => x * x;
console.log("El cuadrado de 5 es:", cuadrado(5));


// Fase 2, punto 3: Arrow Functions como callbacks en arrays
const numbers = [1, 2, 3, 4, 5];

const dobles = numbers.map(n => n * 2);
console.log("Dobles:", dobles); // Resultado esperado: [2, 4, 6, 8, 10] [cite: 70]

const pares = numbers.filter(n => n % 2 === 0);
console.log("Pares:", pares); // Resultado esperado: [2, 4] [cite: 72]


// Fase 2, punto 4: Comparación de 'this' en funciones
const user = {
  name: "Ana",
  normalFunction: function() {
    console.log("Normal:", this.name);
  },
  arrowFunction: () => {
    console.log("Arrow:", this.name);
  }
};

user.normalFunction(); // Imprime "Normal: Ana" [cite: 83]
user.arrowFunction();  // Imprime "Arrow: undefined" [cite: 84]