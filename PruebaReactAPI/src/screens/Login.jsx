//Importamos lo necesario
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router'

//Creamos las listas de usuarios que son permitidos en el login
const users = [
  {
    id: 1,
    email: 'sanguchito@gmail.com',
    username: 'sanguchito',
    password: '12345'
  },
  {
    id: 2,
    email: 'keru@gmail.com',
    username: 'keru',
    password: '12345'
  }
]

const Login = () => {
  //Enlistamos los estados necesarios para un Login exitoso
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    //Si ya existe un token, lo redireccionamos a HOME
    const token = localStorage.getItem('fakestore_token') || sessionStorage.getItem('fakestore_token')
    //Si el token existe
    if (token) {
      //Home
      navigate('/home')
    }
  }, [navigate])

  //Función para enviar el formulario
  const handleSubmit = async (event) => {
    //Evitamos que se envíe con campos vacíos
    event.preventDefault()
    setError('')

    //Validación de usuario o correo
    if (!email.trim() || !password.trim()) {
      setError('El email es inválido, intentelo denuevo')
      return
    }

    setLoading(true)

    try {
      //Buscamos entre la lista local los usuarios creados
      const user = users.find(
        //Datos que coinciden
        (item) => item.email.toLowerCase() === email.trim().toLowerCase() && item.password === password
      )

      if (!user) {
        //Si el usuario o contraseña no son válidos, mensaje de error
        throw new Error('Email/Usuario o contraseña incorrectos, inténtelo denuevo')
      }

      //Simulamos un token falso para la autenticación
      const token = `token-${user.id}-${Date.now()}` //Fecha actual
      const storage = rememberMe ? localStorage : sessionStorage //Guardamos el token en el local y session storage
      //Creamos
      storage.setItem('fakestore_token', token)
      storage.setItem('fakestore_user', user.username)
      storage.setItem('fakestore_email', user.email)

      //Tras un inicio de sesión exitoso, redirigimos a la página
      navigate('/home')
    } catch (error_) {
      setError(error_.message || 'Error al iniciar sesión. Intenta nuevamente.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-8 rounded-4xl bg-white p-6 shadow-xl shadow-slate-200/50 md:p-10 md:flex-row md:items-center">
        <div className="w-full">
          <div className="max-w-xl">
            <h1 className="text-center text-3xl font-bold text-slate-900 sm:text-4xl">Inicia sesión</h1>
            <br />
            <h2 className="text-center block text-lg font-medium text-slate-400">Ingresa tus credenciales para continuar</h2>
          </div>

          <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-4">
              <label className="block text-sm font-medium text-slate-700">Correo electrónico</label>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition duration-200 focus:border-indigo-500 focus:bg-white"
                required
              />
            </div>

            <div className="space-y-4">
              <label className="block text-sm font-medium text-slate-700">Contraseña</label>
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition duration-200 focus:bg-white"
                required
              />
            </div>

            {error && (
              <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert" aria-live="polite">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center rounded-2xl bg-gray-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-slate-400"
            >
              {loading ? 'Ingresando...' : 'Iniciar sesión'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login
