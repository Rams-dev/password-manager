import { useState } from 'react'
import './App.css'
import Login from './components/login'
import supabase from './utils/supabase'
import { encrypt } from './utils/encript'
import { getSession, setSession } from './services/session'
import Alert from './components/alerts'


function App() {

  const [isLoading, setIsLoading] = useState(false);
  const [session, setSession] = useState();

  function handlelogin(credentials){
    credentials.password = encrypt(credentials.password)
    
  }

  return (
    <>
    
    <Login handleLogin={handlelogin} isLoading={isLoading}/>
    </>
  )
}

export default App
