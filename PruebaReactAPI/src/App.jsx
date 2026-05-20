//Importamos React Router
import { BrowserRouter as Router, Routes, Route } from 'react-router'
//Importamos las páginas que utilizaremos
import Home from './pages/Home'
import Login from './screens/Login.jsx'
import Products from './pages/Products'

//Creamos la función
function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/products" element={<Products />} />
        </Routes>
      </Router>
    </>
  )
}

export default App
