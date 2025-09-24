import axios from 'axios';
import type { Move, PokeapiResponse } from './interfaces/pokeapi-response.interface';
//Forma explicita de hacer una clase
/* export class PokemonClass {
    public id: number;
    public name: string;

    constructor(id: number, name: string) {
        this.id = id;
        this.name = name;
        console.log('constructor llamado');
    }
} */

export class PokemonClass {
    
    get imageUrl() : string{
        return `https://pokemon.com/${this.id}.jpg`;
    }

    constructor(
        public readonly id: number,
        public name: string,
        //public imageUrl: string
    ) {

    }

    public scream() {
        console.log(`${ this.name.toUpperCase() }!!!`)
        this.speak();
    }

    private speak() {
        console.log(`${this.name}, ${this.name}`)
    }

    /* 
    Tambien se puede declarar de forma explicita 
    que el metodo 'getMoves' es un metodo que devuelve
    una promesa que resuelve un arreglo de movimientos
     */
    async getMoves() : Promise<Move[]> {
        //const moves = 10
        const { data } = await axios.get<PokeapiResponse>('https://pokeapi.co/api/v2/pokemon/4');
        console.log(data.moves);
        return data.moves;
    }
}


export const charmander2 = new PokemonClass(5, 'Charmander 5');

// charmander2.id = 10;
//charmander2.name = 'Mew';

//Se puede devolver el getter como cualquier otra propiedad
//console.log(charmander2.imageUrl);

//charmander2.speak();
//charmander2.scream();

//console.log(charmander2.getMoves())

charmander2.getMoves();