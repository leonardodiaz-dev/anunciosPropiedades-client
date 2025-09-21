import { useForm } from "react-hook-form";
import type { FormDatos } from "../interfaces/user";
import { useAuth } from "../context/AuthContext";
import { useEffect } from "react";
import { editUser } from "../services/users";
import { useToast } from "../context/ToastProvider";
import type { ApiError } from "../interfaces/apiError";

const Datos = () => {
    const { register, handleSubmit, reset, formState: { errors } } = useForm<FormDatos>();

    const { user, setUser } = useAuth()
    const { showToast } = useToast()

    useEffect(() => {
      
        if (user) {
            reset({
                nombre: user.nombre,
                apellidos: user.apellidos,
                dni: user.dni,
                email: user.email,
                celular: user.celular
            })
        }
    }, [user])

    const onSubmit = async (data: FormDatos) => {
        try {
            if (user?.id_usuario) {
                const res = await editUser(user?.id_usuario, data)
                console.log(res)
                setUser((prev) => ({
                    ...prev,
                    ...res,
                }));
                localStorage.setItem("user", JSON.stringify({ ...user, ...res }));
                showToast('Los datos del usuario se actualizaron correctamente', {
                    type: 'success'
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
        <div className="flex flex-col justify-start items-center gap-5 min-h-screen">
            <h2 className="text-2xl font-semibold">Datos</h2>

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col justify-center items-start gap-3 w-full lg:w-2/5 p-5"
            >
                <h4 className="text-xl font-semibold">Personales</h4>

                <div className="flex flex-col justify-center items-center w-full gap-2">
                    <input
                        className="border-1 rounded-lg w-full focus:outline-blue-600 border-gray-400 px-3 py-2"
                        type="text"
                        placeholder="Nombre"
                        {...register("nombre", { required: "El nombre es obligatorio" })}
                    />
                    {errors.nombre && (
                        <span className="text-red-500 text-sm">{errors.nombre.message}</span>
                    )}

                    <input
                        className="border-1 rounded-lg w-full focus:outline-blue-600 border-gray-400 px-3 py-2"
                        type="text"
                        placeholder="Apellidos"
                        {...register("apellidos", { required: "Los apellidos son obligatorios" })}
                    />
                    {errors.apellidos && (
                        <span className="text-red-500 text-sm">
                            {errors.apellidos.message}
                        </span>
                    )}

                    <input
                        className="border-1 rounded-lg w-full focus:outline-blue-600 border-gray-400 px-3 py-2"
                        type="text"
                        placeholder="Documento"
                        {...register("dni", { required: "El documento es obligatorio" })}
                    />
                    {errors.dni && (
                        <span className="text-red-500 text-sm">
                            {errors.dni.message}
                        </span>
                    )}
                </div>

                <h4 className="text-xl font-semibold">Contacto</h4>
                <div className="flex flex-col justify-center items-center w-full gap-2">
                    <input
                        className="border-1 rounded-lg bg-gray-300 w-full focus:outline-none border-gray-400 px-3 py-2"
                        type="email"
                        placeholder="Email"
                        {...register("email", {
                            required: "El email es obligatorio",
                            pattern: {
                                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                message: "Ingrese un email válido",
                            },
                        })}
                        readOnly
                    />
                    {errors.email && (
                        <span className="text-red-500 text-sm">{errors.email.message}</span>
                    )}

                    <input
                        className="border-1 rounded-lg w-full focus:outline-blue-600 border-gray-400 px-3 py-2"
                        type="tel"
                        placeholder="Celular"
                        {...register("celular", {
                            required: "El celular es obligatorio",
                            pattern: {
                                value: /^[0-9]{9}$/,
                                message: "Ingrese un celular válido (9 dígitos)",
                            },
                        })}
                    />
                    {errors.celular && (
                        <span className="text-red-500 text-sm">{errors.celular.message}</span>
                    )}
                </div>

                <button
                    type="submit"
                    className="bg-blue-600 px-3 py-2 w-full cursor-pointer text-white rounded-lg"
                >
                    Guardar Cambios
                </button>
            </form>
        </div>
    );
};

export default Datos;
