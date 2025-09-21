import { ChevronDown, ChevronLeft, ChevronRight, Trash2 } from "lucide-react"
import { useContext, useEffect, useState } from "react"
import { AuthContext } from "../context/AuthContext"
import { useDispatch, useSelector } from "react-redux"
import type { AppDispatch, RootState } from "../store/store"
import { actualizarEstadoMensajes, deleteDefinitivamenteMensaje, fetchMensajesByUsuario, setPage } from "../store/mensajeSlice"
import Bandeja from "../components/Interesados/Bandeja"
import { useBandeja } from "../context/BandejaContext"
import { useToast } from "../context/ToastProvider"

const Interesados = () => {

    const { user } = useContext(AuthContext);
    const { isSelected } = useBandeja()
    const dispatch = useDispatch<AppDispatch>();
    const limit = 10
    const [checkedPrincipal, setCheckedPrincipal] = useState(false);
    const [open, setOpen] = useState(false);
    const [selected, setSelected] = useState<string>("");
    const [checkboxSelecionados, setCheckboxSelecionados] = useState<number[]>([]);
    const { mensajes, page, totalPages, total } = useSelector((state: RootState) => state.mensajes);
    const { showToast } = useToast();

    useEffect(() => {

        if (user?.id_usuario) dispatch(fetchMensajesByUsuario({ id: user.id_usuario, page, estado: isSelected === "Bandeja" }));

    }, [user?.id_usuario, page, isSelected]);

    useEffect(() => {
        checkboxSelecionados.length >= 1 ? setCheckedPrincipal(true) : setCheckedPrincipal(false)
    }, [checkboxSelecionados])

    const mensajesBorrados = mensajes.filter(m => m.estado === false);
    const mensajesBandejaEntrada = mensajes.filter(m => m.estado === true);
    
    const handleSelect = (value: string) => {
        setSelected(value);
        setOpen(false);

        if (value === "Leido" || value === "No leido") {
            const filtrados = mensajes
                .filter(m => (value === "Leido" ? m.isLeido : !m.isLeido))
                .map(m => m.id_mensaje ?? 0);
            setCheckboxSelecionados(filtrados);
        }
    };

    const handlePrincipal = () => {
        if (checkedPrincipal) {
            setCheckedPrincipal(false);
            setCheckboxSelecionados([]);
            setSelected("");
        } else {
            setCheckedPrincipal(true);
            setCheckboxSelecionados((prev) => {
                if (isSelected === 'Bandeja') return mensajesBandejaEntrada.map(m => m.id_mensaje ?? 0)
                if (isSelected === 'Eliminados') return mensajesBorrados.map(m => m.id_mensaje ?? 0)
                return prev
            });
            setSelected("todos");
        }
    };

    const handleToggle = (id: number) => {
        setCheckboxSelecionados(prev =>
            prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
        );
    };

    const handleDelete = async () => {
        const count = checkboxSelecionados.length;
        await dispatch(actualizarEstadoMensajes({ ids: checkboxSelecionados, estado: false }));
        setCheckedPrincipal(false);

        if (user?.id_usuario) {
            const result = await dispatch(
                fetchMensajesByUsuario({ id: user.id_usuario, page, estado: isSelected === "Bandeja" })
            ).unwrap();

            if (result && result.mensajes.length === 0 && page > 1) {
                setPage((prev: number) => prev - 1);
                dispatch(fetchMensajesByUsuario({
                    id: user.id_usuario,
                    page: page - 1,
                    estado: isSelected === "Bandeja"
                }));
            }
        }
        showToast(`Se enviaron a mensajes eliminados ${count} ${count > 1 ? 'mensajes' : 'mensaje'}`, {
            type: "success",
            actionLabel: "Deshacer",
            onAction: () => {
                dispatch(
                    actualizarEstadoMensajes({ ids: checkboxSelecionados, estado: true })
                );
                if (user?.id_usuario) dispatch(fetchMensajesByUsuario({ id: user.id_usuario, page, estado: isSelected === "Bandeja" }));
            },
            onClose:() => {
                 setCheckboxSelecionados([])
            }
        });
    };

    const handleEliminarDefinitamente = async () => {
        const count = checkboxSelecionados.length;

        await dispatch(deleteDefinitivamenteMensaje(checkboxSelecionados));
        setCheckboxSelecionados([]);
        setCheckedPrincipal(false);

        if (user?.id_usuario) {
            const result = await dispatch(
                fetchMensajesByUsuario({ id: user.id_usuario, page, estado: isSelected === "Bandeja" })
            ).unwrap();
            if (!result) return
            if (result.mensajes.length === 0 && page > 1) {
                setPage((prev: number) => prev - 1);
                dispatch(fetchMensajesByUsuario({ id: user.id_usuario, page: page - 1, estado: isSelected === "Bandeja" }));
            }
        }

        showToast(`Se ${count > 1 ? `eliminaron definitivamente ${count} mensajes` : 'elimino definitivamente el mensaje'}`, {
            type: "success",
        });
    };

    const getCountLimit = () => {
        if (page < totalPages) {
            return page * limit;
        }
        if (page === 1) {
            return isSelected === "Bandeja"
                ? mensajesBandejaEntrada.length
                : mensajesBorrados.length;
        }
        return total;
    };

    const getCountInit = () => page === 1 ? 1 : (page - 1) * limit + 1;

    return (
        <div>
            <div className="bg-gray-200 rounded-lg py-3 px-4 mb-3 flex items-center gap-3 relative">
                <input
                    className="w-5 h-5 accent-blue-600 cursor-pointer"
                    type="checkbox"
                    checked={checkedPrincipal}
                    onChange={handlePrincipal}
                />

                <div className="relative">
                    <button
                        onClick={() => setOpen(!open)}
                        className="p-1 rounded-full hover:bg-gray-300 transition"
                    >
                        <ChevronDown size={18} />
                    </button>

                    {open && (
                        <div className="absolute mt-2 right-0 w-32 bg-white border border-gray-300 rounded-lg shadow-lg z-10">
                            <div
                                className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                                onClick={() => handleSelect("Leido")}
                            >
                                Leído
                            </div>
                            <div
                                className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                                onClick={() => handleSelect("No leido")}
                            >
                                No leído
                            </div>
                        </div>
                    )}
                </div>

                <div>
                    {(checkboxSelecionados.length > 0 && isSelected === 'Bandeja') && (
                        <Trash2 className="cursor-pointer" size={18} onClick={handleDelete} />
                    )}
                </div>
                <div>
                    {(checkboxSelecionados.length > 0 && isSelected === 'Eliminados') && (
                        <p
                            className="hover:text-gray-500 text-gray-800 cursor-pointer"
                            onClick={handleEliminarDefinitamente}
                        >
                            Eliminar definitivamente
                        </p>
                    )}
                </div>

                {
                    total > 0 && (
                        <div className="flex items-center gap-2 ml-auto">
                            <span> {getCountInit()} - {getCountLimit()} de {total}</span>
                            <button
                                disabled={page <= 1}
                                onClick={() => dispatch(setPage(page - 1))}
                                className="px-2 py-1 bg-white rounded disabled:opacity-50"
                            >
                                <ChevronLeft />
                            </button>
                            <button
                                disabled={page >= totalPages}
                                onClick={() => dispatch(setPage(page + 1))}
                                className="px-2 py-1 bg-white rounded disabled:opacity-50"
                            >
                                <ChevronRight />
                            </button>
                        </div>
                    )
                }
            </div>

            {isSelected === 'Bandeja' ? (
                <Bandeja
                    mensajes={mensajesBandejaEntrada}
                    selected={selected}
                    checkboxSelecionados={checkboxSelecionados}
                    onToggle={handleToggle}
                />
            ) : (
                <Bandeja
                    mensajes={mensajesBorrados}
                    selected={selected}
                    checkboxSelecionados={checkboxSelecionados}
                    onToggle={handleToggle}
                />
            )}
        </div>
    );
};

export default Interesados