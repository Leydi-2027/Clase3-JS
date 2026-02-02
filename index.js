//Operadores de comparación

let num1=10;
let num2=20;

console.log(num1===num2); //False
let comparacion=num1!==num2;
console.log(num1+"no es igual a:"+num2+"?"+comparacion); //True

const PASSWORD= "VisualStudio25";
let userPassword=prompt("Ingrese la contraseña:");

let validar= userPassword === PASSWORD;
alert("Mi contraseña es correcta?" + validar );

let esMayor=num1 > num2;
let esMayorIgual = num1>= num2;