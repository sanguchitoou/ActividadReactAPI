import { useEffect } from 'react'
import { useNavigate } from 'react-router'
//Componente NAVBAR
import Nav from '../components/Navbar.jsx'

const Home = () => {
  //Usamos el navigate
  const navigate = useNavigate()
  //Token reservado
  const token = localStorage.getItem('fakestore_token') || sessionStorage.getItem('fakestore_token')
  //Token reservado
  const user = localStorage.getItem('fakestore_user') || sessionStorage.getItem('fakestore_user') || ''

  useEffect(() => {
    //Si no hay token, redirige al login
    if (!token) {
      navigate('/')
    }
  }, [navigate, token])

  //Función logout
  const handleLogout = () => {
    //Borra todos los datos de sesión del almacenamiento local y de sesión.
    localStorage.removeItem('fakestore_token')
    localStorage.removeItem('fakestore_user')
    localStorage.removeItem('fakestore_email')
    sessionStorage.removeItem('fakestore_token')
    sessionStorage.removeItem('fakestore_user')
    sessionStorage.removeItem('fakestore_email')
    navigate('/') // Redirige al login después de cerrar sesión.
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      {token && <Nav />} {/* Muestra la navegación solo si hay token. */}
      <div className="flex flex-col items-center justify-center flex-grow">
        <header className="text-center">
          <h1 className="text-4xl font-bold text-gray-950">
            Bienvenido{user ? `, ${user}` : ''}
          </h1>
          <p className="mt-4 text-gray-700">Explora toda la API creada y el lenguaje latin 🤣🤣</p>
        </header>
        <main className="mt-8">
          <button onClick={handleLogout} className="px-6 py-3 text-white bg-gray-950 rounded-lg hover:bg-gray-800">
            Cerrar Sesión
          </button>
        </main>
      </div>
    </div>
  )
}

export default Home
