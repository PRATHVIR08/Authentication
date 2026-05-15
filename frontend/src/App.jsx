import { useState } from 'react'
import Login from './pages/login'
import Registration from './pages/registration'
import './App.css'

function App() {
  const [page, setPage] = useState('login')

  return (
    <>
      {page === 'login' ? (
        <Login onSwitch={() => setPage('register')} />
      ) : (
        <Registration onSwitch={() => setPage('login')} />
      )}
    </>
  )
}

export default App
