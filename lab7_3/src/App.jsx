import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
// Pass function to a child component to update a specific property of JSON object in the parent
const Rating=({currentStars,onUpdate}) =>(
  <div>
    <p>Current Rating:{currentStars}⭐</p>
    {/* Tiggle onUpdate with a new  value */}
    <button onClick={()=>onUpdate(5)}>Rate 5 stars</button>

  </div>
)

function App() {
  const[movie,setMovie] = useState({title:"Inception",stars:0});
  
  const hnadleScoreUpdate = (newstars)=>{
    const updateMovie = {...movie,stars:newstars};
    setMovie(updateMovie);
    localStorage.setItem("movie",JSON.stringify(updateMovie));
  }
  return (
    <>
    <h1>{movie.title}</h1>
    {/* Pass the callback function to the child component */}
    <Rating currentStars={movie.stars} onUpdate={hnadleScoreUpdate}/>
    
    </>
  )
}

export default App
