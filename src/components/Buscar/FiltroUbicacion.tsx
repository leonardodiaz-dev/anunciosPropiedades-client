import { useEffect, useRef, useState } from "react";
import type { ResultadoUbicacion } from "../../interfaces/distrito";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../store/store";
import axios from "axios";
import { Search, X } from "lucide-react";
import { useClickOutside } from "../../hooks/useClickOutside";
import { setUbicacion } from "../../store/ubicacionSlice";

type Props = {
    ubicacion: ResultadoUbicacion | null;
    resultados: ResultadoUbicacion[];
    setResultados: React.Dispatch<React.SetStateAction<ResultadoUbicacion[]>>;
    searchParams: URLSearchParams;
    navigate: (url: string) => void;
    tipoOperacion: string
};

const FiltroUbicacion = ({ ubicacion, resultados, setResultados, tipoOperacion, searchParams, navigate }: Props) => {

    const dispatch = useDispatch<AppDispatch>()
    const [busqueda, setBusqueda] = useState<string>("")
    const [open, setOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const delayDebounce = setTimeout(() => {
            if (busqueda.trim().length > 1) {
                axios
                    .get(`${import.meta.env.VITE_API_URL}/distritos/buscar`, {
                        params: { q: busqueda },
                    })
                    .then((res) => setResultados(res.data))
                    .catch(() => setResultados([]));
            } else {
                setResultados([]);
            }
        }, 500);

        return () => clearTimeout(delayDebounce);
    }, [busqueda]);

    useClickOutside(containerRef, () => {
        setOpen(false);
    }, open);

    const handleSelect = (item: ResultadoUbicacion) => {
        dispatch(setUbicacion(item))
        setBusqueda("");
        setOpen(false);
        setResultados([]);
        const newParams = new URLSearchParams(searchParams);
        newParams.set("ubicacionId", item.id);
        navigate(`/buscar/${tipoOperacion}?${newParams.toString()}`);
    };

    const handleRemove = () => {
        dispatch(setUbicacion(null))
        const newParams = new URLSearchParams(searchParams);
        newParams.delete("ubicacionId");
        navigate(`/buscar/${tipoOperacion}?${newParams.toString()}`);
    };

    return (
        <div className="w-80 h-11  relative" ref={containerRef}>
            <div className="relative flex items-center border h-full border-gray-300 rounded-lg px-2 py-1">

                {ubicacion && (
                    <div className="flex items-center bg-gray-100 text-gray-800 rounded-md px-2 py-1 text-sm mr-2">
                        <p className="whitespace-nowrap">{ubicacion.label}</p>
                        <button
                            onClick={handleRemove}
                            className="ml-1 cursor-pointer text-gray-600 hover:text-gray-900"
                        >
                            <X size={14} />
                        </button>
                    </div>
                )}

                <input
                    type="text"
                    id="busqueda"
                    placeholder="Ingresa departamentos o distritos"
                    value={busqueda}
                    onFocus={() => setOpen(true)}
                    onChange={(e) => setBusqueda(e.target.value)}
                    className="flex-1 min-w-0 border-none outline-none bg-transparent text-sm truncate placeholder:truncate"
                />

                <Search size={18} className="text-gray-400" />
            </div>

            {open && resultados.length > 0 && (
                <ul className="absolute w-full border max-h-52 overflow-y-auto border-gray-200 rounded-lg mt-1 bg-white shadow-lg z-10">
                    {resultados.map((r) => (
                        <li
                            key={r.id}
                            onMouseDown={() => handleSelect(r)}
                            className="p-2 hover:bg-gray-100 cursor-pointer text-sm"
                        >
                            {r.label}
                        </li>
                    ))}
                </ul>
            )}
        </div>

    );
};

export default FiltroUbicacion;