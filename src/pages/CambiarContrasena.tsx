import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { cambiarContrasena } from "../services/users";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastProvider";
import type { ApiError } from "../interfaces/apiError";

interface FormCambiarContrasena {
  contrasena_actual: string
  nueva_contrasena: string
  repetir_contrasena: string
}

const CambiarContrasena = () => {
  const { register, handleSubmit, formState: { errors, isValid } } = useForm<FormCambiarContrasena>({
    mode: "onChange",
  });
  const { user } = useAuth()
  const { showToast } = useToast()

  const [showPassword, setShowPassword] = useState({
    actual: false,
    nueva: false,
    repetir: false,
  });

  const onSubmit = async (data: FormCambiarContrasena) => {
   
    try {
      if (user?.id_usuario) {
        const res = await cambiarContrasena(user.id_usuario, {
          contrasena_actual: data.contrasena_actual,
          nueva_contrasena: data.nueva_contrasena
        })
        showToast(res.message, {
          type: "success"
        })
      }
    } catch (error) {
      const apiError = error as ApiError;
      showToast(apiError.message, {
        type: "error"
      })
    }
  };


  return (
    <div className="flex flex-col justify-start items-center min-h-screen px-4">
      <div className="rounded-2xl p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Cambiar Contraseña
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <h2 className="text-lg font-semibold">Contraseña Actual</h2>
          <div>
            <div className="relative">
              <input
                type={showPassword.actual ? "text" : "password"}
                placeholder="Contraseña Actual"
                {...register("contrasena_actual", {
                  required: "La contraseña actual es obligatoria",
                })}
                className={`w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition ${errors.contrasena_actual ? "border-red-500" : ""
                  }`}
              />
              <button
                type="button"
                onClick={() =>
                  setShowPassword((prev) => ({
                    ...prev,
                    actual: !prev.actual,
                  }))
                }
                className="absolute inset-y-0 right-3 flex items-center text-gray-500"
              >
                {showPassword.actual ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {errors.contrasena_actual && (
              <div className="h-5 mt-1">
                <p className="text-red-500 text-xs">
                  {errors.contrasena_actual.message}
                </p>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-semibold">Nueva Contraseña</h2>
            <p className="text-sm">La nueva contraseña debe tener minimo 8 caracteres</p>
          </div>
          <div>
            <div className="relative">
              <input
                type={showPassword.nueva ? "text" : "password"}
                placeholder="Nueva Contraseña"
                {...register("nueva_contrasena", {
                  required: "La nueva contraseña es obligatoria",
                  minLength: {
                    value: 8,
                    message: "La contraseña debe tener al menos 8 caracteres",
                  },
                  maxLength:{
                    value:16,
                    message:"La contraseña debe tener maximo 16 caracteres"
                  },
                  pattern: {
                    value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d])[A-Za-z\d\S]{8,}$/,
                    message:
                      "Debe incluir al menos 1 mayúscula, 1 número y 1 carácter especial",
                  },
                })}
                className={`w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition ${errors.nueva_contrasena ? "border-red-500" : ""
                  }`}
              />
              <button
                type="button"
                onClick={() =>
                  setShowPassword((prev) => ({
                    ...prev,
                    nueva: !prev.nueva,
                  }))
                }
                className="absolute inset-y-0 right-3 flex items-center text-gray-500"
              >
                {showPassword.nueva ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {errors.nueva_contrasena && (
              <div className="h-5 mt-1">
                <p className="text-red-500 text-sm mt-1">
                  {errors.nueva_contrasena.message}
                </p>
              </div>
            )}
          </div>

          <div>
            <div className="relative">
              <input
                type={showPassword.repetir ? "text" : "password"}
                placeholder="Repetir Nueva Contraseña"
                {...register("repetir_contrasena", {
                  required: "Debe repetir la nueva contraseña",
                })}
                className={`w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition ${errors.repetir_contrasena ? "border-red-500" : ""
                  }`}
              />
              <button
                type="button"
                onClick={() =>
                  setShowPassword((prev) => ({
                    ...prev,
                    repetir: !prev.repetir,
                  }))
                }
                className="absolute inset-y-0 right-3 flex items-center text-gray-500"
              >
                {showPassword.repetir ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {errors.repetir_contrasena && (
              <div className="h-5 mt-1">
                <p className="text-red-500 text-sm mt-1">
                  {errors.repetir_contrasena.message}
                </p>
              </div>
            )}
          </div>
          <button
            type="submit"
            disabled={!isValid}
            className={`w-full px-4 py-2 font-medium rounded-xl shadow-md transition
          ${!isValid
                ? "bg-gray-200 text-gray-600 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 text-white cursor-pointer"}`}
          >
            Guardar Cambios
          </button>

        </form>
      </div>
    </div>
  )
}

export default CambiarContrasena