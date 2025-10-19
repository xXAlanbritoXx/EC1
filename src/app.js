// import { saludar } from './src/modules/saludos.js';
// import { despedir } from './src/modules/despedidas.js';

// const { getPokemonById } = require('./act10/promises.js');

// console.log(saludar('Alan'));
// console.log(despedir('Alan'));

// import { sumar, restar, multiplicar, dividir } from './src/modules/operaciones.js';

// console.log('Suma: ', sumar(5, 3));
// console.log('Resta: ', restar(5, 3));
// console.log('Multiplicación: ', multiplicar(5, 3));
// console.log('División: ', dividir(5, 3));


// require('./act5/variables-entorno.js');

// require('./act6/destructuring.js');

// require('./act7/callbacks.js');
// require('./act8/async-await.js');
// require('./act9/promises.js');

// require('./act10/promises.js');

// getPokemonById(3)
//     .then(pokemon => console.log(pokemon))
//     .catch(error => console.error(error));
    
// const {getPokemonById} = require('./act11/async-await.js');

// getPokemonById(2)
//     .then(pokemon => console.log(pokemon))
//     .catch(error => console.error(error));

const {
  getPokemonById,
} = require("./act13/patronAdapter");

getPokemonById(8)
  .then((pokemon) => console.log({ pokemon }))
  .catch((err) => console.log("Por favor intente de nuevo"))
  .finally(() => console.log("Finalizamos"));


