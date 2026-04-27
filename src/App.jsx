
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Details from './pages/Details'
import NotFound from './pages/NotFound'
import { MovieProvider } from './contaxt/MovieContaxt'

function App() {
  

  return (
    <>
     <MovieProvider>
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
     <Route path='/details/:id' element={<Details/>}/>
     <Route path="*" element={<NotFound />} />
    </Routes>
    </BrowserRouter>
    </MovieProvider>
    </>
  )
}

export default App
