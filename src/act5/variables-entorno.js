// console.log(process);

const user = process.env.USER
const password = process.env.PASSWORD
const port = process.env.PORT 

console.log(`Usuario: ${user}`);
console.log(`Password: ${password}`);
console.log(`Puerto: ${port}`);

const nodeEnv = process.env.NODE_ENV || 'development'

if(process.env.NODE_ENV === 'production'){
    console.log('Production optimizations enabled');
}else{
    console.log(`Running in ${nodeEnv} mode`);
}