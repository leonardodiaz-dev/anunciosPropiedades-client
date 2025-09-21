import { useEffect, useState } from "react";
import type { TipoPropiedad } from "../../interfaces/tipoPropiedad";
import { getAllTipoPropiedad } from "../../services/tipoPropiedad";
import { useNavigate, useSearchParams } from "react-router-dom";
import { FiltroOperacion } from "./FiltroOperacion";
import FiltroTipoPropiedad from "./FiltroTipoPropiedad";
import { FiltroDormitorios } from "./FiltroDormitorios";
import FiltroPrecio from "./FiltroPrecio";
import FiltroUbicacion from "./FiltroUbicacion";
import type { ResultadoUbicacion } from "../../interfaces/distrito";

type Props = {
    ubicacion:ResultadoUbicacion | null
    tipoOperacion: string
    selectedTipos:string[]
    minDorm:number | ""
    maxDorm:number | ""
    minPrecio:number | ""
    maxPrecio:number | ""
    moneda:"Soles" | "Dolares"
}

const FiltroPropiedad = ({ ubicacion,tipoOperacion,selectedTipos,minDorm,maxDorm,minPrecio,maxPrecio,moneda }: Props) => {

    const navigate = useNavigate()
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);
    const [tiposPropiedades, setTiposPropiedades] = useState<TipoPropiedad[]>([])
    const toggleDropdown = (dropdownName: string) => {
        setOpenDropdown(openDropdown === dropdownName ? null : dropdownName);
    };
    const [searchParams] = useSearchParams();
    const [resultados, setResultados] = useState<ResultadoUbicacion[]>([]);

    useEffect(() => {
        const fetchTipoPropiedades = async () => {
            const res = await getAllTipoPropiedad()
            setTiposPropiedades(res)
        }
        fetchTipoPropiedades()
    }, [])

    return (
        <div className='flex flex-wrap flex-row items-start w-full sm:w-5/6 gap-3'>
            <FiltroUbicacion
                ubicacion={ubicacion}
                resultados={resultados}
                setResultados={setResultados}
                searchParams={searchParams}
                navigate={navigate}
                tipoOperacion={tipoOperacion}
            />

            <FiltroOperacion
                tipoOperacion={tipoOperacion}
                openDropdown={openDropdown || ''}
                toggleDropdown={toggleDropdown}
                navigate={navigate}
                searchParams={searchParams}
            />
            <FiltroTipoPropiedad
                tiposPropiedades={tiposPropiedades}
                selectedTipos={selectedTipos}
                openDropdown={openDropdown || ''}
                toggleDropdown={toggleDropdown}
                searchParams={searchParams}
                navigate={navigate}
                tipoOperacion={tipoOperacion}
            />

            <FiltroDormitorios
                minDorm={minDorm}
                maxDorm={maxDorm}
                openDropdown={openDropdown ?? ''}
                toggleDropdown={toggleDropdown}
                searchParams={searchParams}
                tipoOperacion={tipoOperacion}
                navigate={navigate}
            />

            <FiltroPrecio
                minPrecio={minPrecio}
                maxPrecio={maxPrecio}
                moneda={moneda}
                openDropdown={openDropdown ?? ''}
                toggleDropdown={toggleDropdown}
                searchParams={searchParams}
                tipoOperacion={tipoOperacion}
                navigate={navigate}
            />
        </div>
    )
}

export default FiltroPropiedad