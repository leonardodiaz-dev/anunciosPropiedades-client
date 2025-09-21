import { useEffect, useState } from 'react'
import { useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { getAllPropiedades, getPropiedadesRecomendadas } from '../services/propiedad'
import type { Propiedad, PropiedadPaginate } from '../interfaces/propiedad'
import ListaPropiedades from '../components/Buscar/ListaPropiedades'
import FiltroPropiedad from '../components/Buscar/FiltroPropiedad'
import type { AppDispatch, RootState } from '../store/store'
import { useDispatch, useSelector } from 'react-redux'
import Pagination from '../components/Buscar/pagination'
import PropiedadCard from '../components/Buscar/PropiedadCard'
import SkeletonCards from '../components/common/SkeletonsCards'
import OverlayLoader from '../components/common/OverlayLoader'
import { X } from 'lucide-react'
import { clearTipos } from '../store/tipoPropiedadSlice'
import { setMaxDorm, setMinDorm } from '../store/dormitorioSlice'
import { setMaxPrecio, setMinPrecio } from '../store/precioSlice'
import { setUbicacion } from '../store/ubicacionSlice'
import type { ApiError } from '../interfaces/apiError'
import { useToast } from '../context/ToastProvider'

const Buscar = () => {

    const { tipoOperacion } = useParams()
    const dispatch = useDispatch<AppDispatch>()
    const [isInitialLoading, setIsInitialLoading] = useState(true);
    const [isLoading, setIsLoading] = useState(false)
    const location = useLocation();
    const navigate = useNavigate()
    const [propiedades, setPropiedades] = useState<Propiedad[] | null>(null)
    const [propiedadPaginate, setPropiedadPaginate] = useState<PropiedadPaginate>({} as PropiedadPaginate)
    const [searchParams] = useSearchParams();
    const selectedTipos = useSelector((state: RootState) => state.tipos.selectedTipos)
    const { minDorm, maxDorm } = useSelector((state: RootState) => state.dormitorios)
    const { minPrecio, maxPrecio, moneda } = useSelector((state: RootState) => state.precios)
    const { ubicacion } = useSelector((state: RootState) => state.ubicacion)
    const [currentPage, setCurrentPage] = useState<number>(0);
    const [totalPages, setTotalPages] = useState<number>(0)
    const [recomendadas, setRecomendadas] = useState<Propiedad[] | null>(null)
    const { showToast } = useToast()

    useEffect(() => {

        const fetchPropiedades = async () => {

            if (!isInitialLoading) setIsLoading(true);

            try {
                const tipos = searchParams.get("tipos");
                const minDorm = searchParams.get("minDorm");
                const maxDorm = searchParams.get("maxDorm");
                const precioMin = searchParams.get("precioMin");
                const precioMax = searchParams.get("precioMax");
                const ubicacionId = searchParams.get("ubicacionId");
                const page = searchParams.get("page");
                const moneda = searchParams.get("moneda");

                const res = await getAllPropiedades({
                    tipo_operacion: tipoOperacion,
                    minDorm: Number(minDorm),
                    maxDorm: Number(maxDorm),
                    tipos_propiedades: tipos ? tipos.split(",") : [],
                    precioMin: Number(precioMin),
                    precioMax: Number(precioMax),
                    ubicacionId: String(ubicacionId),
                    moneda: String(moneda),
                    page: Number(page),
                });
                setPropiedadPaginate(res);
                setPropiedades(res.data);
                setCurrentPage(res.page);
                setTotalPages(res.totalPages);
            } catch (error) {
                const apiError = error as ApiError;
                showToast(apiError.message, {
                    type: "error"
                })
            } finally {
                setIsInitialLoading(false);
                setTimeout(() => setIsLoading(false), 400);
            }
        };
        fetchPropiedades()
    }, [tipoOperacion, location.search]);

    useEffect(() => {

        const fetchPropiedadesRecomendadas = async () => {
            const res = await getPropiedadesRecomendadas()
            setRecomendadas(res)
        }
        fetchPropiedadesRecomendadas()
    }, [])

    const mostrarMensaje = () => {
        let mensaje: string = `${propiedadPaginate.total} `;

        const tipos = searchParams.get("tipos")?.split(",") ?? [];
        const minDorm = Number(searchParams.get("minDorm")) || null;
        const maxDorm = Number(searchParams.get("maxDorm")) || null;
        const precioMin = Number(searchParams.get("precioMin")) || null;
        const precioMax = Number(searchParams.get("precioMax")) || null;
        const moneda = searchParams.get("moneda") || null;

        if (tipos.length > 0) {
            if (tipos.length === 1) {
                mensaje += `${tipos[0]} `;
            } else {
                const pluralizar = (tipo: string) => {
                    switch (tipo.toLowerCase()) {
                        case "departamento":
                            return "Departamentos";
                        case "local":
                            return "Locales";
                        case "terreno":
                            return "Terrenos";
                        default:
                            return tipo + "s";
                    }
                };

                const tiposPlural = tipos.map(pluralizar);
                mensaje += `${tiposPlural.join(" o ")} `;
            }
        } else {
            mensaje += "Inmuebles ";
        }

        if (minDorm && !maxDorm) {
            mensaje += `con más de ${minDorm} ${minDorm > 1 ? "dormitorios" : "dormitorio"} `;
        }
        if (!minDorm && maxDorm) {
            mensaje += `con hasta ${maxDorm} ${maxDorm > 1 ? "dormitorios" : "dormitorio"} `;
        }
        if (minDorm && maxDorm) {
            mensaje += `desde ${minDorm} hasta ${maxDorm} dormitorios `;
        }

        if (precioMin && !precioMax) {
            mensaje += `desde ${moneda === 'Soles' ? `S/ ${precioMin.toLocaleString()}` : `$ ${precioMin.toLocaleString()}`} `;
        }
        if (!precioMin && precioMax) {
            mensaje += `hasta ${moneda === 'Soles' ? `S/ ${precioMax.toLocaleString()}` : `$ ${precioMax.toLocaleString()}`} `;
        }
        if (precioMin && precioMax) {
            mensaje += `entre ${moneda === "Soles"
                ? `S/ ${precioMin.toLocaleString()}`
                : `$ ${precioMin.toLocaleString()}`
                } y ${moneda === "Soles"
                    ? `S/ ${precioMax.toLocaleString()}`
                    : `$ ${precioMax.toLocaleString()}`
                } `;
        }

        mensaje += `en ${tipoOperacion}`;
        return mensaje.trim();
    };

    const limpiarFiltros = () => {
        dispatch(clearTipos())
        dispatch(setMinDorm(""))
        dispatch(setMaxDorm(""))
        dispatch(setMinPrecio(""))
        dispatch(setMaxPrecio(""))
        dispatch(setUbicacion(null))
        navigate(`/buscar/${tipoOperacion}`);
    }


    return (
        <div className='flex flex-col justify-center items-center px-3 py-5 gap-5 w-full'>

            <FiltroPropiedad
                tipoOperacion={tipoOperacion ?? ''}
                selectedTipos={selectedTipos}
                minDorm={minDorm}
                maxDorm={maxDorm}
                minPrecio={minPrecio}
                maxPrecio={maxPrecio}
                ubicacion={ubicacion}
                moneda={moneda}
            />

            {
                propiedades && propiedades.length > 0 && (
                    <div className='w-full sm:w-5/6'>
                        <h3 className='text-start'>{mostrarMensaje()}</h3>
                    </div>
                )
            }

            {isInitialLoading ? (
                <SkeletonCards />
            ) : propiedades && propiedades.length > 0 ? (
                <>
                    {console.log(isLoading)}
                    {isLoading && <OverlayLoader />}
                    <ListaPropiedades propiedades={propiedades} ItemComponent={PropiedadCard} />
                </>
            ) : (
                <>
                    {recomendadas && recomendadas.length > 0 && (
                        <div className="flex flex-col items-center gap-4 min-h-screen w-full justify-center">
                            <div className="flex flex-row items-center gap-2">
                                <p>No se encontraron inmuebles con esos filtros.</p>
                                <div className="flex items-center bg-gray-100 text-gray-800 rounded-md px-2 py-1 text-sm mr-2">
                                    <p>Limpiar</p>
                                    <button
                                        className="ml-1 cursor-pointer text-gray-600 hover:text-gray-900"
                                        onClick={limpiarFiltros}
                                    >
                                        <X size={18} />
                                    </button>
                                </div>
                            </div>
                            <h4 className="text-lg font-semibold">Quizás te interesen:</h4>
                            <ListaPropiedades propiedades={recomendadas} ItemComponent={PropiedadCard} />
                        </div>
                    )}
                </>
            )}

            <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                searchParams={searchParams}
                basePath={`/buscar/${tipoOperacion}`}
            />
        </div>
    )
}

export default Buscar