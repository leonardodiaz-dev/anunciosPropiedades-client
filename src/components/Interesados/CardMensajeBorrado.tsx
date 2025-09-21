import type { Mensaje } from "../../interfaces/mensaje"

type Props = {
    mensaje: Mensaje
}

const CardMensajeBorrado = ({ mensaje }: Props) => {
    return (
        <div className="flex bg-white rounded-lg w-full p-3 shadow-md justify-between items-center">
            <div className="flex flex-col justify-center items-start gap-2">
                <p>
                    La persona de nombre{" "}
                    {mensaje.remitente?.nombre || mensaje.contacto?.nombre}, DNI:{" "}
                    {mensaje.remitente?.dni || mensaje.contacto?.dni}, Email:{" "}
                    {mensaje.remitente?.email || mensaje.contacto?.email} y número de teléfono:{" "}
                    {mensaje.remitente?.celular || mensaje.contacto?.telefono} ha enviado un
                    mensaje
                </p>
                <p className="font-semibold">
                    Mensaje: <span className="font-normal">{mensaje.mensaje}</span>
                </p>
            </div>
        </div>
    )
}

export default CardMensajeBorrado