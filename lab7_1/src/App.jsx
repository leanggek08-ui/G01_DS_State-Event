import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
// learn hwo to retrieve and parse a JSON string from local Storage
function App() {
  
  const defaultUser = {name:"Guest",visits:0};
  //initialization state by reading "user_data" from localStorage
  const[user,setUser] = useState(()=>{
    const saved = localStorage.getItem("user_data");
    return saved? JSON.parse(saved):defaultUser;
  });
  return (
    <>
     <div className='p-10'>
      <h1>Welcome,{user.name}</h1>
      <p>Visits:{user.visits}</p>

     </div>
    </>
  )
}

export default App
