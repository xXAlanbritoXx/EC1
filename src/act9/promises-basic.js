// ===================================================================
// Ejercicio 1: Creación básica de una Promise
// Corresponde a: 01-ejemplo-basico-promise.js
// ===================================================================
console.log("--- Inicia Ejercicio 1: Promesa Básica ---");

const promesaBasica = new Promise((resolve, reject) => {
  const exito = true;
  if (exito) {
    resolve("La operación fue exitosa.");
  } else {
    reject("Ocurrió un error en la operación.");
  }
});

promesaBasica
  .then(resultado => console.log("Then:", resultado))
  .catch(error => console.log("Catch:", error));

console.log("--- Finaliza Ejercicio 1 ---\n");


// ===================================================================
// Ejercicio 2: Simulación de login con objeto user
// Corresponde a: 02-ejemplo-login-promise.js
// ===================================================================
console.log("--- Inicia Ejercicio 2: Simulación de Login (espera 2 segundos) ---");

const user = {
  username: "admin",
  password: "1234",
  active: true,
};

function login(user) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (user.username !== "admin" || user.password !== "1234") {
        reject("Credenciales incorrectas");
        return;
      }
      if (!user.active) {
        reject("El usuario está inactivo, contacte al administrador.");
        return;
      }
      resolve(`Bienvenido ${user.username}, acceso concedido.`);
    }, 2000); // Simula una demora de red
  });
}

// Ejecución de la promesa de login
login(user)
  .then((mensaje) => console.log(mensaje))
  .catch((error) => console.log(error))
  .finally(() => console.log("--- Finaliza Ejercicio 2 ---\n"));


// ===================================================================
// Ejercicio 3: Encadenamiento de Promises
// Corresponde a: 03-ejemplo-encadenamiento-promises.js
// ===================================================================
console.log("--- Inicia Ejercicio 3: Encadenamiento de Promesas (3 segundos en total) ---");

function step1() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Paso 1 completado");
      resolve();
    }, 1000);
  });
}

function step2() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Paso 2 completado");
      resolve();
    }, 1000);
  });
}

function step3() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Paso 3 completado");
      resolve();
    }, 1000);
  });
}

// Encadenamiento
step1()
  .then(() => step2())
  .then(() => step3())
  .then(() => console.log("Todos los pasos completados"))
  .finally(() => console.log("--- Finaliza Ejercicio 3 ---"));