import './style.css'
import typescriptLogo from './typescript.svg'
import viteLogo from '/vite.svg'
import { setupCounter } from './counter.ts'
import { age, name } from './bases/01-types.ts'
import { bulbasur, pokemonIds, pokemon2 } from './bases/02-objects.ts'
import { charmander2 } from './bases/03-classes.ts'


document.querySelector<HTMLDivElement>('#app')!.innerHTML = `

  <h1> Hello ${name} ${age}!!!</h1>

  <p> ${pokemonIds.join(', ')} </p>
  <p> ${bulbasur.name} </p>
  <p> ${pokemon2.join(', ')} </p>
  <p>03-classes -> ${charmander2.name} ${charmander2.id}</p>
  

  <div>
    <a href="https://vite.dev" target="_blank">
      <img src="${viteLogo}" class="logo" alt="Vite logo" />
    </a>
    <a href="https://www.typescriptlang.org/" target="_blank">
      <img src="${typescriptLogo}" class="logo vanilla" alt="TypeScript logo" />
    </a>
    <h1>Vite + TypeScript</h1>
    <div class="card">
      <button id="counter" type="button"></button>
    </div>
    <p class="read-the-docs">
      Click on the Vite and TypeScript logos to learn more
    </p>
  </div>
`

setupCounter(document.querySelector<HTMLButtonElement>('#counter')!)
