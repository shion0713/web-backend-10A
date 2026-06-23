import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const text = "JSXの基本";
  const h1ClassName = "font-normal";
  const idDeleted = false;
  const hasLead = true;
  const items = [];
  const fruits = ["りんご", "ばなな", "ぶどう", "みかん", "もも"];
  return  (
    <>
      <h1 className={h1ClassName}>{text}</h1>
      <p>{1+2}</p>
      {idDeleted ? <del>JavaScript</del> : <p>Javasprict</p>}
      {hasLead && <p>Javascript</p>}
      {items.length === 0 && <p>データなし</p>}
      <ul>
      {fruits.map( (fruit, index) => {
        return (
          <li key={index}>{fruit}</li>
        )
      })}
      </ul>
    </>
  );
}

export default App
