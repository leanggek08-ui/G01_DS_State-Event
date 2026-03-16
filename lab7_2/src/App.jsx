import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
// use callback function to update sate and save the change to local storage
function App() {
  const[profile,setProfile] = useState({name:"Hok Tin",isOnline:false});
  const toggleStatus = ()=>{
    const updatedProfile = {...profile,isOnline:!profile.isOnline};
    //update React State
    setProfile(updatedProfile);
    //save to localstorage as a JSON string
    localStorage.setItem("profile",JSON.stringify(updatedProfile));
  }
  return (
    <>
    <h2 className={profile.isOnline? "text-red-500":"text-gray-500"}>
      User is {profile.isOnline?"Online":"Offline"}
    </h2>
    <button onClick={toggleStatus} className='border p-2'>Change Status</button>
    </>
  )
}

export default App
