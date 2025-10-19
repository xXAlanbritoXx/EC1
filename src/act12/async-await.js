    // ===================================================================
// Fase 1: Función asíncrona básica
// ===================================================================
console.log("--- Inicia Fase 1: Función Asíncrona Básica (espera 2 segundos) ---");

function esperar(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function ejemploAsync() {
  console.log("Inicio de la función...");
  await esperar(2000);
  console.log("Han pasado 2 segundos");
  console.log("--- Finaliza Fase 1 ---\n");
}

ejemploAsync();


// ===================================================================
// Fase 2: Login con objeto user usando async/await
// ===================================================================
// Se ejecutará después de la Fase 1
setTimeout(() => {
    console.log("--- Inicia Fase 2: Login con async/await (espera 2 segundos) ---");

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
                // Nota: El PDF tiene un error aquí (!user.active), lo corregí para que funcione lógicamente.
                if (!user.active) { 
                    reject("El usuario está inactivo, contacte al administrador.");
                    return;
                }
                resolve(`Bienvenido ${user.username}, acceso concedido.`);
            }, 2000);
        });
    }

    async function ejecutarLogin() {
        try {
            const mensaje = await login(user);
            console.log(mensaje);
        } catch (error) {
            console.log(error);
        } finally {
            console.log("--- Finaliza Fase 2 ---\n");
        }
    }

    ejecutarLogin();
}, 2100); // Retraso para que se ejecute después de la fase 1


// ===================================================================
// Fase 3: Flujo secuencial con async/await
// ===================================================================
// Se ejecutará después de la Fase 2
setTimeout(() => {
    console.log("--- Inicia Fase 3: Flujo Secuencial (3 segundos en total) ---");

    function step(nombre, tiempo) {
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log(`${nombre} completado`);
                resolve();
            }, tiempo);
        });
    }

    async function ejecutarPasos() {
        await step("Paso 1", 1000);
        await step("Paso 2", 1000);
        await step("Paso 3", 1000);
        console.log("Todos los pasos completados con async/await");
        console.log("--- Finaliza Fase 3 ---");
    }

    ejecutarPasos();
}, 4200); // Retraso para que se ejecute después de la fase 2