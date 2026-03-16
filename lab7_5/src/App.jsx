import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
// Prevent from refresh and save a complete user object to Local Storage
function App() {
  const [formData,setFormData] = useState({username:"",email:""});
  const handleSubmit = (e) =>{
    // stop the browser form refreshing
    e.defaultvale();
    //save the current fromData object to Local Storage
    localStorage.setItem("session",JSON.parse(formData));
    alert("Data Saved to Local Storage!");

  }
  return (
    <>
     <form onSubmit={handleSubmit} className='p-10 flex flex-col gap-4'>
      <input type='text' placeholder='Name....' onChange={(e)=>setFormData({...formData,username:e.target.value})}/>
      <input type="email" placeholder='Email' onChange={(e)=>setFormData({...formData,email:e.target.value})}/>
      <button type="submit" className='bg-black text-white p-2'>Save Session</button>

     </form>
    </>
  )
}

export default App
