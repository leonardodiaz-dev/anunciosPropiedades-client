import { ArrowLeft } from "lucide-react"
import { useLocation, useNavigate } from "react-router-dom"
import type { User } from "../interfaces/user"
import { useForm } from "react-hook-form"
import { loginUser } from "../services/users"
import { useContext, useState } from "react"
import { AuthContext } from "../context/AuthContext"
import type { ApiError } from "../interfaces/apiError"
import { useToast } from "../context/ToastProvider"
import { toggleFavorito } from "../services/favoritos"

const Login = () => {

  const { register, handleSubmit, formState: { errors } } = useForm<Pick<User, 'email' | 'contrasena'>>()
  const { login } = useContext(AuthContext)
  const [loading, setLoading] = useState<boolean>(false)
  const navigate = useNavigate()
  const { showToast } = useToast()
  const location = useLocation();

  const onSubmit = async (data: Pick<User, 'email' | 'contrasena'>) => {
    try {
      setLoading(true)
      const res = await loginUser(data)
      login(res.user, res.token, res.expiresAt)
      const pending = localStorage.getItem("pendingAction");
      if (pending) {
        const { type, propiedadId } = JSON.parse(pending);
        if (type === "favorito" && propiedadId && res.user.id_usuario) {
          await toggleFavorito(propiedadId, res.user.id_usuario);
        }
        localStorage.removeItem("pendingAction");
      }
      const redirectPath = location.state?.from?.pathname || "/";
      navigate(redirectPath, { replace: true });
    } catch (error) {
      const apiError = error as ApiError;
      showToast(apiError.message, {
        type: "error"
      })
    } finally {
      setLoading(false)
    }
  }
  return (
    <div className="h-screen w-screen flex flex-col items-center justify-center bg-gray-100">
      <div className="w-96">
        <div className="w-32 px-3 py-2 rounded-md bg-blue-500 cursor-pointer my-2 hover:bg-blue-600 transition">
          <div className="flex items-center gap-2 text-white font-medium"
            onClick={() => navigate('/')}>
            <ArrowLeft size={18} />
            <span>Atrás</span>
          </div>
        </div>

        <div className="bg-white shadow-lg rounded-2xl w- p-8">
          <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
            Iniciar sesión
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            <div>
              <label className="block text-gray-600 text-sm mb-1">Correo electrónico</label>
              <input
                type="email"
                placeholder="ejemplo@gmail.com"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                {...register("email", { required: "El email es obligatorio" })}
              />
              {errors.email && (
                <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="block text-gray-600 text-sm mb-1">Contraseña</label>
              <input
                type="password"
                placeholder="********"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                {...register("contrasena", { required: "La contraseña es obligatoria" })}
              />
              {errors.contrasena && (
                <p className="text-sm text-red-500 mt-1">{errors.contrasena.message}</p>
              )}
            </div>

            <button
              type="submit"
              className={`w-full ${loading ? 'bg-gray-300 text-gray-600' : 'bg-blue-600 text-white hover:bg-blue-700'} py-2 rounded-lg cursor-pointer font-semibold transition`}
              disabled={loading}
            >
              {loading ? 'Cargando...' : 'Ingresar'}
            </button>
          </form>

          <p className="text-sm text-center text-gray-600 mt-6">
            ¿No tienes cuenta?{" "}
            <a href="/register" className="text-blue-600 font-semibold hover:underline">
              Regístrate
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login