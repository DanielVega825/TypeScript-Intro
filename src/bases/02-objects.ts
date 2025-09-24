export const pokemonIds = [1,20,30,34,66]

//en Js no podemos crear validaciones para los datos del objeto
/* export const pokemon = {
    id: 1,
    name: 'Bulbasur'
} */



//En Ts es posible gracias a las interfaces
//se utilizan para definir contratos y estructuras de objetos
interface pokemon {
    id: number;
    name: string;
    // ? -> optional
    age?: number;
}

export const bulbasur: pokemon = {
    id: 1,
    name: 'Bulbasur'
    
}

export const charmander: pokemon = {
    id: 2,
    name: 'charmander',
    age: 25
}

export const pokemon2: pokemon[] = [];

pokemon2.push(bulbasur, charmander);




/* 
Aunque el error exista, en el compilador
web no va a haber error debio a que el navegador
compila código Js (Recordar que el navegador
hace una conversion de ts a js)
*/
//okemonIds.push('ldjldj')
pokemonIds.push( +'1' )




console.log(pokemonIds)
console.log(bulbasur)

console.log(pokemon2[1])