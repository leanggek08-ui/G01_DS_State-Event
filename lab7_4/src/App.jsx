import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
// Pass a function to a child component to update a specific property of a JSON onject in the parent

const CounterControls = ({onAdd,onReset})=>(
  <div className='flex gap-2'>
    <button onClick={onAdd} className='bg-blue-100 p-2'>Add +1</button>
    <button onClick={onReset} className='bg-red-100 p-2'>Reset</button>
  </div>
)

function App() {
  const [stats,setStars] = useState({clicks:0,lastUpdate:""});

  const updateState = (newClicks) =>{
    const newData ={clicks:newClicks,lastUpdate:new Date().toLocaleTimeString()};
    setStars(newData);
    localStorage.setItem("stats",JSON.stringify(newData));
  }

  return (
    <>
     <h3>Clicks:{stats.clicks}| Last:{stats.lastUpdate}</h3>
     <CounterControls onAdd={()=>updateState(stats.clicks+1)} 
      onReset={()=> setStars(0)}/>
    </>
  )
}

export default App
