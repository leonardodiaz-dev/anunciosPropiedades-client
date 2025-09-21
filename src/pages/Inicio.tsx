import { useEffect, useState } from "react"
import { getAllTipoPropiedad } from "../services/tipoPropiedad"
import type { TipoPropiedad } from "../interfaces/tipoPropiedad"
import type { ResultadoUbicacion } from "../interfaces/distrito"
import axios from "axios"
import { useNavigate, useSearchParams } from "react-router-dom"
import { useDispatch } from "react-redux"
import type { AppDispatch } from "../store/store"
import { setUbicacion } from "../store/ubicacionSlice"
import { toggleTipo } from "../store/tipoPropiedadSlice"

type TipoOperacion = 'alquiler' | 'venta'

const Inicio = () => {

    const [searchParams] = useSearchParams();
    const [tipoOperacion, setTipoOperacion] = useState<TipoOperacion>("alquiler")
    const [tiposPropiedades, setTiposPropiedades] = useState<TipoPropiedad[]>([])
    const [selectTipoPropiedad, setSelectTipoPropiedad] = useState<string>("")
    const [idUbicacion, setIdUbicacion] = useState<string>("")
    const [busqueda, setBusqueda] = useState<string>("")
    const [resultados, setResultados] = useState<ResultadoUbicacion[]>([]);
    const dispatch = useDispatch<AppDispatch>()
    const navigate = useNavigate()

    const fetchTipoPropiedades = async () => {
        const res = await getAllTipoPropiedad()
        setTiposPropiedades(res)
    }

    useEffect(() => {
        fetchTipoPropiedades()
    }, [])

    useEffect(() => {
        const delayDebounce = setTimeout(() => {
            if (busqueda.trim().length > 1 && idUbicacion === "") {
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
    }, [busqueda, idUbicacion]);


    const handleSelect = (item: ResultadoUbicacion) => {
        setBusqueda(item.label)
        dispatch(setUbicacion(item))
        setIdUbicacion(item.id)
        setResultados([]);
    };

    const handlebuscar = () => {
        if (idUbicacion !== "") searchParams.set("ubicacionId", idUbicacion)
        if (selectTipoPropiedad !== "") searchParams.set("tipos", selectTipoPropiedad)
        navigate(`/buscar/${tipoOperacion}?${searchParams.toString()}`);
    }

    return (
        <div className="relative h-screen bg-[url('/comedor.webp')] bg-cover bg-center">
            <div className="absolute flex flex-col justify-center items-start w-full sm:w-4/5 md:w-3/5
                top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-2 py-3 rounded-lg shadow-md">
                <div className="flex flex-row justify-center items-center rounded-t-lg bg-white gap-3 p-3">
                    <p className={`px-3 py-2 text-lg cursor-pointer ${tipoOperacion === 'alquiler' ? 'underline decoration-blue-600 decoration-2 underline-offset-4' : ''}`}
                        onClick={() => {
                            setTipoOperacion('alquiler')
                            localStorage.setItem('tipo_operacion', 'alquiler')
                        }}>Alquilar
                    </p>
                    <p className={`px-3 py-2 text-lg cursor-pointer ${tipoOperacion === 'venta' ? 'underline decoration-blue-600 decoration-2 underline-offset-4' : ''}`}
                        onClick={() => {
                            setTipoOperacion('venta')
                            localStorage.setItem('tipo_operacion', 'venta')
                        }}>Venta</p>
                </div>
                <div className="flex flex-row justify-center items-center bg-white w-full rounded-tr-lg rounded-br-lg rounded-bl-lg 
                    rounded-tl-none p-3 gap-3">
                    <select className="border border-gray-300 rounded-lg focus:outline-blue-600 px-3 py-2 h-14"
                        onChange={(e) => {
                            const nombre = e.target.options[e.target.selectedIndex].text;
                            dispatch(toggleTipo(nombre))
                            setSelectTipoPropiedad(nombre);
                        }}>
                        <option value="">Todos</option>
                        {
                            tiposPropiedades.map(t => (
                                <option key={t.id_tipoPropiedad} value={t.id_tipoPropiedad}>
                                    {t.nombre}
                                </option>
                            ))
                        }
                    </select>
                    <div className="relative w-full">
                        <input type="text" value={busqueda}
                            className="border border-gray-300 rounded-lg px-3 focus:outline-blue-600 w-full py-2 h-14" placeholder="Ingresa la direccion o la ciudad"
                            onChange={(e) => setBusqueda(e.target.value)}
                        />
                        {resultados.length > 0 && (
                            <ul className="absolute w-full border max-h-52 overflow-y-auto border-gray-200 rounded-lg mt-2 bg-white shadow-lg z-10">
                                {resultados.map((r) => (
                                    <li
                                        key={r.id}
                                        onClick={() => handleSelect(r)}
                                        className="p-2 hover:bg-gray-100 cursor-pointer"
                                    >
                                        {r.label}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                    <button className="text-md text-white rounded-lg bg-[#1D4ED8] px-3 py-2 h-14 w-36 font-semibold cursor-pointer"
                        onClick={() => handlebuscar()}>
                        Buscar
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Inicio