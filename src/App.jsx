import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import LovelyRunnerImg from './assets/lovely runner.jpg'

function MoviCard({title,gener,rating,Img}){
  return(
    <div className='movie-card'>
      <h3>{title}</h3>
      <p>{gener}</p>
      <span>⭐{rating}</span>
      <img src={Img} alt="movie-poster" srcset="" />
      
    </div>
  );
}


function App() {


  return (
    <>
    <MoviCard></MoviCard>
    <MoviCard></MoviCard>
      
    </>
  )
}

export default App
