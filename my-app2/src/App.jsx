import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const fruits = ["りんご", "ばなな", "ぶどう", "みかん", "もも"];
  const myFavorite = "みかん";
  const persons = ["伊藤", "鈴木", "佐藤"];

  return (
    <>
    <ul>
      {fruits.map((fruit, index) =>(
        <li key={index}>
          {fruit === myFavorite ? <strong>{fruit}</strong>:fruit}
        </li>
      ))}
    </ul>

    <h1>連絡先一覧</h1>
    <ul>
        {persons.map((person, index) => (
          <li key={index}>{person}</li>
        ))}
    </ul>
    </>
  )
}

export default App
