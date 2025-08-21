import './App.css'
import { useState } from 'react'

function App() {

  const [user, setUser] = useState(0)

 

  function change(){
    setUser(user+1)
  }

    function Barchinoy(){
    setUser(user-1)
  
    
  }
  
  return (
    <>
     <h1>{user}</h1>
     <h2>{Barchinoy}</h2>
     
     <button onClick={()=>change()}>count+</button>

     <button onClick={()=>Barchinoy()}>count-</button>
    </>
    )}


export default App
