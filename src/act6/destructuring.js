const person = {
    firstName: 'Alan',
    lastName: 'Ochoa',
    age: 20,
}

let { firstName, lastName, age } = person;

console.log(firstName);
console.log(lastName);
console.log(age);

let{lastName: myLastName } = person;
console.log(myLastName)

console.log(person);

//Destructuring de cadenas de texto

console.log('Destructuring de cadenas de texto');

let text = "Esta es una cadena de texto";

let [s1, s2,s3,s4] = text;

console.log("s3: ", s2);

//Crear un arreglo
const fruits =["Orange", "Banana", "Mango", "Watermelon", "Pineapple"];

let [fruit1, fruit2,,,fruit5] = fruits;

console.log(fruit5);

//Crear un array apartir de un array
const numbers = [10, 20, 30, 40, 50 ,60, 70];

//Destructuring

const [a,b,...rest] = numbers;
console.log(rest);

//Acceder a varias variables de entorno

const {PORT = 3000, HOST = "localhost"} = process.env;

console.log(`Server running at http://${HOST}:${PORT}`);