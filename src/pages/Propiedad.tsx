import { useContext, useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { getPropiedadBySlug } from "../services/propiedad"
import GaleriaPropiedad from "../components/Propiedad/GaleriaPropiedad"
import type { Propiedad as Property } from "../interfaces/propiedad"
import { MapPin, RulerDimensionLine } from "lucide-react"
import { AuthContext } from "../context/AuthContext"
import type { Mensaje, MensajeForm } from "../interfaces/mensaje"
import { useForm } from "react-hook-form"
import { createMensaje } from "../services/mensajes"
import { useToast } from "../context/ToastProvider"
import { createVisualizacion } from "../services/visualizaciones"
import type { ApiError } from "../interfaces/apiError"

const Propiedad = () => {

  const { slug } = useParams()
  const [propiedad, setPropiedad] = useState<Property | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const { register, handleSubmit, reset, formState: { errors } } = useForm<Mensaje>()
  const { user } = useContext(AuthContext)
  const { showToast } = useToast()

  const fetchPropiedad = async () => {
    if (slug) {
      const res = await getPropiedadBySlug(slug)
      setPropiedad(res)
    }
  }

  const addNewVisualizacion = async () => {
    if (propiedad?.id_propiedad) {
      await createVisualizacion(propiedad?.id_propiedad)
    }
  }

  useEffect(() => {
    fetchPropiedad()
  }, [slug])

  useEffect(() => {
    if (!propiedad) return;

    if (user) {
      if (user.id_usuario !== propiedad.usuarioId) {
        addNewVisualizacion();
      }
    } else {
      addNewVisualizacion();
    }
  }, [propiedad, user]);

  const onSubmit = async (data: Mensaje) => {
    if (!propiedad?.usuarioId) return
    try {
      setLoading(true)
      const mensaje: MensajeForm = {
        destinatarioId: propiedad.usuarioId,
        propiedadId: Number(propiedad?.id_propiedad),
        remitenteId: user?.id_usuario,
        mensaje: data.mensaje,
        contacto: data.contacto
      }
      await createMensaje(mensaje)
      showToast("El mensaje se envio con exito", {
        type: "success",
      });
    } catch (error) {
      const apiError = error as ApiError;
      showToast(apiError.message, {
        type: "error",
      });
    } finally {
      setLoading(false)
      reset()
    }

  }

  if (!propiedad) {
    return <div className="flex justify-center items-center min-h-screen">...Cargando</div>
  }

  return (
    <div className="min-h-screen px-5 py-3">
      <GaleriaPropiedad imagenes={propiedad.imagenes} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-2">
        <div className="flex flex-col justify-center items-start gap-3 w-full lg:col-span-2 p-2">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-md font-medium text-gray-500">{propiedad?.tipoPropiedad?.nombre}</p>
            {(propiedad?.area_construida || propiedad.area_construida !== 0) && (
              <p className="text-md font-medium text-gray-500">· {propiedad?.area_construida} m²</p>
            )}
            {(propiedad?.dormitorios || propiedad.dormitorios !== 0) && (
              <p className="text-md font-medium text-gray-500">· {propiedad?.dormitorios} dormitorios</p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <p className="text-lg font-semibold">{propiedad?.tipo_operacion}</p>
            {propiedad?.tipo_moneda === "Soles" ? (
              <p className="text-lg font-semibold">
                S/ <span>{propiedad?.precio?.toLocaleString("es-PE")}</span>
              </p>
            ) : (
              <p className="text-lg font-semibold">
                $ <span>{propiedad?.precio?.toLocaleString("es-PE")}</span>
              </p>
            )}
          </div>

          <hr className="border-t border-gray-300 my-3 w-full" />

          <div>
            <p>
              <MapPin className="inline-block" /> <span>{propiedad?.direccion}</span>
            </p>
          </div>

          <hr className="border-t border-gray-300 my-3 w-full" />

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {propiedad?.area_total && (
              <div className="flex flex-col justify-center items-center gap-1">
                <RulerDimensionLine />
                <p>{propiedad.area_total} m² total</p>
              </div>
            )}
            {(propiedad?.area_construida || propiedad.area_construida !== 0) && (
              <div className="flex flex-col justify-center items-center gap-1">
                <RulerDimensionLine />
                <p>{propiedad.area_construida} m² construida</p>
              </div>
            )}
            {(propiedad?.banos || propiedad.banos !== 0) && (
              <div className="flex flex-col justify-center items-center gap-1">
                <RulerDimensionLine />
                <p>{propiedad.banos} baños</p>
              </div>
            )}
            {(propiedad?.dormitorios || propiedad.dormitorios !== 0) && (
              <div className="flex flex-col justify-center items-center gap-1">
                <RulerDimensionLine />
                <p>{propiedad.dormitorios} dormitorios</p>
              </div>
            )}
          </div>

          <hr className="border-t border-gray-300 my-3 w-full" />

          <div className="flex flex-col justify-center items-start gap-3">
            <h2 className="text-xl font-semibold">
              {propiedad?.titulo} en {propiedad?.distrito?.nombre}{" "}
              {propiedad?.tipo_moneda === "Soles" ? "S/" : "$"}
              {propiedad?.precio?.toLocaleString("es-PE")}
            </h2>
            <p>{propiedad?.descripcion}</p>
          </div>

          <hr className="border-t border-gray-300 my-3 w-full" />

          <div className="flex flex-col justify-center items-start gap-3">
            <h4 className="text-lg font-semibold">Características</h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {propiedad?.caracteristicas?.map((c) => (
                <div key={c.id_caracteristica}>
                  <p className="text-md">• {c.nombre}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {
          user?.id_usuario !== propiedad?.usuarioId && (
            <div className="flex flex-col border border-gray-300 rounded-lg p-5 w-full gap-3 h-fit">
              <h2 className="text-lg font-semibold">Contacta al anunciante</h2>
              <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col justify-center items-center gap-3">
                <div className="w-full">
                  <input
                    className={`${user?.id_usuario !== undefined ? 'bg-gray-300 text-gray-700' : 'text-black'} border border-gray-300 focus:outline-none rounded-lg w-full p-2`}
                    type="text"
                    value={user?.email}
                    readOnly={user?.id_usuario !== undefined}
                    placeholder="Email"
                    {...register("contacto.email", { required: "El email es obligatorio" })}
                  />
                  {errors.contacto?.email && (
                    <p className="text-sm text-red-500 mt-1">{errors.contacto.email.message}</p>
                  )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full">
                  <div>
                    <input
                      className="border border-gray-300 rounded-lg focus:outline-blue-500 p-2 w-full"
                      type="text"
                      value={user?.nombre}
                      placeholder="Nombre"
                      {...register("contacto.nombre", { required: "El nombre es obligatorio" })}
                    />
                    {errors.contacto?.nombre && (
                      <p className="text-sm text-red-500 mt-1">{errors.contacto.nombre.message}</p>
                    )}
                  </div>
                  <div>
                    <input
                      className="border border-gray-300 rounded-lg focus:outline-blue-500 p-2 w-full"
                      type="text"
                      value={user?.celular}
                      placeholder="Teléfono"
                      {...register("contacto.telefono", { required: "El telefono es obligatorio" })}
                    />
                    {errors.contacto?.telefono && (
                      <p className="text-sm text-red-500 mt-1">{errors.contacto.telefono.message}</p>
                    )}
                  </div>
                </div>
                <div className="w-full">
                  <input
                    className="border border-gray-300 rounded-lg focus:outline-blue-500 w-full p-2"
                    type="text"
                    value={user?.dni}
                    placeholder="Dni"
                    {...register("contacto.dni", { required: "El dni es obligatorio" })}
                  />
                  {errors.contacto?.dni && (
                    <p className="text-sm text-red-500 mt-1">{errors.contacto.dni.message}</p>
                  )}
                </div>
                <div className="w-full">
                  <textarea
                    className="border border-gray-300 rounded-lg focus:outline-blue-500 w-full p-2"
                    rows={3}
                    value={'Hola quiero que se comuniquen conmigo por el anuncio que acabo de ver en Inmoblia'}
                    placeholder="Mensaje"
                    {...register("mensaje", { required: "El mensaje es obligatorio" })}
                  />
                  {errors.mensaje?.message && (
                    <p className="text-sm text-red-500 mt-1">{errors.mensaje.message}</p>
                  )}
                </div>
                <button className={`${loading ? 'bg-gray-300 text-gray-600':'bg-blue-600 text-white'} px-3 py-2 w-full rounded-lg cursor-pointer`}
                  disabled={loading}>
                  {loading ? 'Enviando mensaje...' : 'Contactar'}
                </button>
              </form>
            </div>
          )
        }
      </div>
    </div>

  )
}

export default Propiedad