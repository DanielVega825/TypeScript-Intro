export let name: string | number = 'Fernando';
export const age: number = 35;
export const isValid: boolean = true;

name = 'Melisa';

/*
Importante tratar no colocar en los modulos 
código ejecutable
*/

// Código ejecutable :
/* console.log(name); */

// Los `` -> Permiten definir carateres multilinea

export const templateString = ` Esto es un string multilinea 
que puede 
" dobles
' simples
inyectarv valores \$${ name }
expresiones ${1 + 1}
numeros ${ age }
booleano. ${ isValid }`

/* Si no asignas bien una variable puedes
corregir la sentencia declarada con
'ctrl + "."' para ir al apartado de
Quick Fix */

console.log(templateString)