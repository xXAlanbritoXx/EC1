function greet(name, callback) {
    console.log('Procesando...');
    setTimeout(() => {
        callback(`Hola ${name}`)
    }, 2000);
}

function showMessage(message) {
    console.log(message);
}

greet('Alan', showMessage)

const user = { name: 'Alan', password: '12345' }

function login(user, password, callback) {
    setTimeout(() => {
        if (user.name === 'Alan' && password === '12345') {
            callback(null, 'Login exitoso')
        } else {
            callback('Usuario o contraseña incorrectos')
        }
    }, 1500);
}

login(user.username, user.password, callback)