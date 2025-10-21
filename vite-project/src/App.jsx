import './App.css'
import Home from './Home'
import Loginpage from './Loginpage'
import { Routes, Route } from 'react-router-dom'
import Register from './register'
import Welcome from './Welcome.jsx'

function App() {

  return (
    <>
      <div>
        <Routes>
          <Route path='/' element={<Home />} /> 
          <Route path='/W' element={<Welcome/>} /> 
          <Route path='/login' element={<Loginpage />} />
          <Route path='/register' element={<Register />} />
        </Routes>
      </div>
    </>
  )
}

export default App;
