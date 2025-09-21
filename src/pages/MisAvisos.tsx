import { useContext, useEffect, useState } from "react"
import { AuthContext } from "../context/AuthContext"
import PropiedadAviso from "../components/MisAvisos/PropiedadAviso"
import Pagination from "../components/Buscar/pagination"
import { useNavigate, useSearchParams } from "react-router-dom"
import { Archive, ArchiveRestore, Search, X } from "lucide-react"
import { useDispatch, useSelector } from "react-redux"
import type { AppDispatch, RootState } from "../store/store"
import { fetchPropiedadesByUsuario, updateEstadoArchivarPropiedades } from "../store/propiedadSlice"
import { useToast } from "../context/ToastProvider"
import SkeletonCards from "../components/common/SkeletonsCards"

const MisAvisos = () => {

    const { user } = useContext(AuthContext)
    const navigate = useNavigate()
    const dispatch = useDispatch<AppDispatch>()
    const { propiedades, status, total, totalPages } = useSelector((state: RootState) => state.propiedades)
    const [searchParams] = useSearchParams();
    const [checked, setChecked] = useState<boolean>(false)
    const [checkboxSelecionados, setCheckboxSelecionados] = useState<number[]>([]);
    const statusParam = searchParams.get("status")
    const searchParam = searchParams.get("search")
    const [searchValue, setSearchValue] = useState<string>("")
    const { showToast } = useToast()
    const pageParam = Number(searchParams.get("page")) || 1;

    useEffect(() => {

        if (user?.id_usuario) {
            dispatch(fetchPropiedadesByUsuario({
                id: user.id_usuario,
                page: pageParam,
                status: String(statusParam),
                search: searchParam ?? ""
            }))
        }

    }, [user?.id_usuario, searchParams])

    useEffect(() => {

        if (checkboxSelecionados.length >= 1) setChecked(true)
        if(checkboxSelecionados.length === 0 && propiedades.length !== 0) setChecked(false)    

    }, [checkboxSelecionados])

    const handleTogglePrincipal = () => {
        if (checked) {
            setCheckboxSelecionados([])
        } else {
            if (propiedades) {
                setCheckboxSelecionados(propiedades.map(p => p.id_propiedad ?? -1))
            }
        }
        setChecked(!checked)
    }

    const handleToggle = (id: number) => {
        setCheckboxSelecionados(prev =>
            prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
        );
    };

    const handleArchivar = async (status: boolean) => {
        const accion = status ? 'archivo' : 'restauro';
        try {
            await dispatch(updateEstadoArchivarPropiedades({ ids: checkboxSelecionados, status })).unwrap();

            if (user?.id_usuario) {
                await dispatch(fetchPropiedadesByUsuario({
                    id: user.id_usuario,
                    page: pageParam,
                    status: String(statusParam)
                })).unwrap();
            }
            setCheckboxSelecionados([]);
            showToast(`Se ${accion} ${checkboxSelecionados.length} ${checkboxSelecionados.length > 1 ? 'avisos' : 'aviso'}`, {
                type: "success",
            });
        } catch (error) {
            showToast(`Ocurrió un error al ${accion}.`, {
                type: "error"
            });
        }
    };

    const deleteFiltro = (nombre: string) => {
        const newParams = new URLSearchParams(searchParams);
        newParams.delete(nombre)
        navigate(`/panel/mis-avisos?${newParams.toString()}`)
        if (nombre === 'search') setSearchValue("")
    }

    const filtrar = (nombreParam: string, value: string) => {
        const newParams = new URLSearchParams(searchParams);
        newParams.set(nombreParam, value)
        navigate(`/panel/mis-avisos?${newParams.toString()}`)
    }

    return (

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 p-7">
            <div className="flex flex-col justify-around gap-5 h-42 rounded-lg bg-gray-100 p-3">
                <div className="flex flex-row justify-between">
                    <h2 className="text-lg font-semibold">Filtros</h2>
                    {
                        (statusParam || searchParam) && (
                            <p className="font-medium cursor-pointer text-md"
                                onClick={() => {
                                    const newParams = new URLSearchParams(searchParams);
                                    newParams.delete("status");
                                    newParams.delete("search")
                                    setSearchValue("")
                                    navigate(`/panel/mis-avisos`)
                                }}>Limpiar Filtros</p>
                        )
                    }
                </div>

                {[{ nombre: "search", value: searchParam }, { nombre: "status", value: statusParam }]
                    .filter(i => i.value)
                    .map((i, idx) => (
                        <div
                            key={idx}
                            className="relative inline-flex items-center rounded-lg bg-blue-600 px-3 py-2 text-white w-fit"
                        >
                            <p className="mr-5 whitespace-nowrap">{i.value}</p>
                            <X
                                size={17}
                                className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer"
                                onClick={() => deleteFiltro(i.nombre)}
                            />
                        </div>
                    ))
                }

                <div
                    className='flex flex-row justify-start border-gray-300 border-1 items-center gap-2 rounded-lg w-full px-3 cursor-pointer py-4'
                    onClick={() => filtrar("status", "archivado")}>
                    <p className="text-black">Bandeja Archivados</p>
                </div>
            </div>
            <div className="col-span-1 lg:col-span-3 w-full">
                <div className="flex flex-row justify-start items-center gap-5 bg-gray-200 rounded-lg p-3 mb-3">
                    <div className="flex flex-row justify-center items-center gap-4">
                        <input className="w-5 h-5 accent-blue-600 cursor-pointer" type="checkbox" checked={checked} onChange={() => handleTogglePrincipal()} />
                        {
                            statusParam && checked && checkboxSelecionados.length >= 1 ? (
                                <span title="Restaurar propiedad">
                                    <ArchiveRestore
                                        className="cursor-pointer"
                                        onClick={() => handleArchivar(false)} />
                                </span>

                            ) : checked && checkboxSelecionados.length >= 1 ? (
                                <span title="Archivar propiedad">
                                    <Archive
                                        className="cursor-pointer"
                                        onClick={() => handleArchivar(true)}
                                    />
                                </span>
                            ) : (
                                <></>
                            )
                        }
                        {
                            checked && checkboxSelecionados.length >= 1 ? (
                                <span>{`Selecionaste ${checkboxSelecionados.length > 1 ? `${checkboxSelecionados.length} avisos` : `${checkboxSelecionados.length} aviso`}`}</span>
                            ) : (
                                <span>{`Se encontro ${total >= 0 ? `${total} avisos` : `${total} aviso`}`}</span>
                            )
                        }

                    </div>
                    <div className="relative flex items-center bg-white h-full border-gray-300 rounded-lg px-2 py-1">
                        <input
                            className="flex-1 min-w-0 h-10 w-60 outline-none bg-white truncate p-2"
                            type="text"
                            placeholder="ID/Titulo/Dirección"
                            value={searchValue}
                            onChange={(e) => setSearchValue(e.target.value)}
                        />
                        <Search className="w-5 cursor-pointer h-5"
                            onClick={() => filtrar("search", searchValue)} />
                    </div>

                </div>
                <div className='flex flex-col justify-center items-center w-full gap-3'>
                    <div className="flex flex-col justify-center items-center w-full gap-3">
                        {status === "loading" ? (
                            <SkeletonCards width="w-full" height="h-56" />
                        ) : status === "failed" ? (
                            <div className="flex flex-col items-center gap-4 min-h-[24rem] w-full justify-center">
                                <p className="text-red-600 font-medium">
                                    Ocurrió un error al cargar los avisos.
                                </p>
                                <button
                                    onClick={() => window.location.reload()}
                                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                                >
                                    Reintentar
                                </button>
                            </div>
                        ) : propiedades.length > 0 ? (
                            <>
                                {propiedades.map((p) => (
                                    <PropiedadAviso
                                        key={p.id_propiedad}
                                        propiedad={p}
                                        onToggle={handleToggle}
                                        checked={checkboxSelecionados.includes(p.id_propiedad ?? -1)}
                                    />
                                ))}
                            </>
                        ) : propiedades.length === 0 && (searchParam || statusParam) ? (
                            <div className="flex flex-col items-center gap-4 min-h-[24rem] w-full justify-center">
                                <p>No se encontraron elementos con este filtro. Prueba eliminando los filtros.</p>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center gap-4 min-h-[24rem] w-full justify-center">
                                <p>No se encontraron avisos.</p>
                            </div>
                        )}
                    </div>
                </div>
                <Pagination
                    currentPage={pageParam}
                    totalPages={totalPages}
                    searchParams={searchParams}
                    basePath="/panel/mis-avisos"
                />
            </div>
        </div>

    )
}

export default MisAvisos