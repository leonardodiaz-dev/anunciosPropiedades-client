import { ArrowLeft } from "lucide-react"
import { useForm } from "react-hook-form"
import { useNavigate } from "react-router-dom"
import type { User } from "../interfaces/user"
import { createUser, loginUser } from "../services/users"
import type { ApiError } from "../interfaces/apiError"
import { useAuth } from "../context/AuthContext"
import { useToast } from "../context/ToastProvider"
import { useState } from "react"

const Registro = () => {

  const navigate = useNavigate()
  const { register, handleSubmit, reset, formState: { errors, isValid } } = useForm<User>({
    mode: "onChange",
  })
  const { login } = useAuth()
  const { showToast } = useToast()
  const [loading, setLoading] = useState<boolean>(false)

  const onSubmit = async (data: User) => {
    try {
      setLoading(true)
      const user = await createUser(data)
      const res = await loginUser({
        email: user.email,
        contrasena: user.contrasena
      })
      login(res.user, res.token, res.expiresAt)
      navigate('/')
      reset()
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
    <div className="flex justify-center items-center min-h-screen bg-gray-100 py-5">
      <div className="w-full p-4 sm:w-3/4 md:w-2/4 lg:w-2/5 xl:w-1/3">
        <div className="w-32 px-3 py-2 rounded-md bg-blue-500 cursor-pointer my-2 hover:bg-blue-600 transition">
          <div className="flex items-center gap-2 text-white font-medium"
            onClick={() => navigate('/login')}>
            <ArrowLeft size={18} />
            <span>Atrás</span>
          </div>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col justify-center items-center rounded-xl shadow-xl bg-white w-full p-6 gap-6">
          <h2 className="text-lg font-semibold">Ingresa los datos para crear tu perfil</h2>
          <div className="flex flex-col justify-start items-start w-full gap-3">
            <h4 className="font-medium">Tipo de usuario</h4>
            <div className="flex flex-col w-full">
              <select
                className="w-full rounded-lg border h-12 focus:outline-blue-500 border-gray-200 px-3 py-2"
                {...register("tipo_usuario", { required: "El tipo de usuario es obligatorio" })}
              >
                <option value="">Selecciona un tipo</option>
                <option value="Particular">Particular</option>
                <option value="Agente">Agente</option>
              </select>
              {errors.tipo_usuario && (
                <p className="text-sm text-red-500 mt-1">{errors.tipo_usuario.message}</p>
              )}
            </div>
            {/* Email */}
            <div className="flex flex-col w-full">
              <input
                className="w-full rounded-lg border h-12 focus:outline-blue-500 border-gray-200 px-3 py-2"
                type="text"
                placeholder="Email"
                {...register("email", { required: "El email es obligatorio" })}
              />
              {errors.email && (
                <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>
              )}
            </div>

            {/* Contraseña */}
            <div className="flex flex-col w-full">
              <input
                className="w-full rounded-lg border h-12 focus:outline-blue-500 border-gray-200 px-3 py-2"
                type="password" placeholder="Contraseña"
                {...register("contrasena", {
                  required: "La contraseña es obligatoria",
                  minLength: {
                    value: 8,
                    message: "La contraseña debe tener al menos 8 caracteres",
                  },
                  pattern: {
                    value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d])[A-Za-z\d\S]{8,}$/,
                    message:
                      "Debe incluir al menos 1 mayúscula, 1 número y 1 carácter especial",
                  },
                })}
              />
              {errors.contrasena && (
                <p className="text-sm text-red-500 mt-1">{errors.contrasena.message}</p>
              )}
            </div>
          </div>
          <div className="flex flex-col justify-start items-start w-full gap-3">
            <h4 className="font-medium">Datos</h4>
            {/* Nombre */}
            <div className="flex flex-col w-full">
              <input
                className="w-full rounded-lg border h-12 focus:outline-blue-500 border-gray-200 px-3 py-2"
                type="text"
                placeholder="Nombre"
                {...register("nombre", { required: "El nombre es obligatorio" })}
              />
              {errors.nombre && (
                <p className="text-sm text-red-500 mt-1">{errors.nombre.message}</p>
              )}
            </div>

            {/* Apellidos */}
            <div className="flex flex-col w-full">
              <input
                className="w-full rounded-lg border h-12 focus:outline-blue-500 border-gray-200 px-3 py-2"
                type="text"
                placeholder="Apellidos"
                {...register("apellidos", { required: "Los apellidos son obligatorios" })}
              />
              {errors.apellidos && (
                <p className="text-sm text-red-500 mt-1">{errors.apellidos.message}</p>
              )}
            </div>

            {/* DNI */}
            <div className="flex flex-col w-full">
              <input
                className="w-full rounded-lg border h-12 focus:outline-blue-500 border-gray-200 px-3 py-2"
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={8}
                placeholder="DNI"
                {...register("dni", {
                  required: "El DNI es obligatorio",
                  pattern: {
                    value: /^[0-9]{8}$/,
                    message: "El DNI debe tener 8 dígitos numéricos",
                  },
                })}
              />
              {errors.dni && (
                <p className="text-sm text-red-500 mt-1">{errors.dni.message}</p>
              )}
            </div>

            {/* Teléfono */}
            <div className="flex flex-col w-full">
              <input
                className="w-full rounded-lg border h-12 focus:outline-blue-500 border-gray-200 px-3 py-2"
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={9}
                placeholder="Teléfono móvil"
                {...register("celular", {
                  required: "El celular es obligatorio",
                  pattern: {
                    value: /^[9][0-9]{8}$/,
                    message: "Número de celular inválido",
                  },
                })}
              />
              {errors.celular && (
                <p className="text-sm text-red-500 mt-1">{errors.celular.message}</p>
              )}
            </div>
          </div>
          <button className={`text-lg w-full 
          ${loading || !isValid ? 'bg-gray-200 text-gray-600 cursor-not-allowed"' :
              'bg-blue-600 hover:bg-blue-700 cursor-pointer text-white'} rounded-lg px-3 py-2`}
            disabled={loading || !isValid}>{loading ? 'Registrando...' : 'Registrarme'}</button>
        </form>
      </div>
    </div>
  )
}

export default Registro