import type { Mensaje } from "../../interfaces/mensaje";
import { useNavigate } from "react-router-dom";
import { formatearFecha } from "../../utils/script";

type Props = {
    mensaje: Mensaje;
    selected: string;
    checked: boolean;
    onToggle: (id: number) => void;
};

const CardMensaje = ({ mensaje, checked, onToggle }: Props) => {

    const navigate = useNavigate()

    return (
        <div
            className={`flex flex-row items-center w-full px-4 py-3 ${mensaje.isLeido ? "bg-gray-300" : "bg-gray-100"
                } border-b border-b-gray-400 last:border-b-0 
     hover:shadow-sm hover:bg-gray-50 cursor-pointer transition`}
        >
            <div className="flex-shrink-0 mr-4">
                <input
                    type="checkbox"
                    className="w-5 h-5 accent-blue-600 cursor-pointer"
                    checked={checked}
                    onChange={() =>
                        mensaje.id_mensaje && onToggle(mensaje.id_mensaje)
                    }
                />
            </div>
            
            <div
                className="flex flex-row items-center justify-between gap-5 w-full overflow-hidden"
                onClick={() => navigate(`/panel/interesados/${mensaje.id_mensaje}`)}
            >
                <div className="w-1/6 flex-shrink-0">
                    <p className="font-semibold text-gray-800 truncate">
                        {mensaje.remitente?.nombre || mensaje.contacto?.nombre}
                    </p>
                </div>

                <div className="flex flex-row items-center gap-3 w-4/6 overflow-hidden">
                    <p className="text-gray-600 truncate flex-1">
                        <span className="font-medium">Mensaje: </span>
                        {mensaje.mensaje}
                    </p>
                    <span className="truncate max-w-[150px]">
                        {mensaje.remitente?.email || mensaje.contacto?.email}
                    </span>
                </div>

                <div className="w-1/6 flex-shrink-0 text-end">
                    <span className="whitespace-nowrap">
                        {formatearFecha(mensaje?.createdAt ?? "")}
                    </span>
                </div>
            </div>
        </div>
    );
};


export default CardMensaje