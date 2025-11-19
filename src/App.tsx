import { BrowserRouter,  Route, Routes } from 'react-router-dom'
import './App.css'
import Login from './pages/Login'
import ConsultProcess from './pages/CosultProcess'
import Home from './pages/Home'
import TopMenu from './components/TopMenu'

function App() {

  const components = [
    {
      title: "Processos",
      href: "/consult",
      description: "consulta de processos",
    },
  ]


  return (
    <BrowserRouter>
      <Routes>
        <Route path='/login' element={Login()}/>
        <Route path='/consult' element={ConsultProcess()}/>
        <Route path='/' element={Home()}/>
        <Route path='*' element={
          <h1 className="text-white">Not Found 🔍...</h1>
        }/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
