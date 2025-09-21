import { Outlet, useNavigate } from "react-router-dom";
import { Mail, Trash2 } from "lucide-react";
import { useBandeja } from "../context/BandejaContext";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../store/store";
import { setPage } from "../store/mensajeSlice";


export default function InteresadosLayout() {
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>()
    const { isSelected, setIsSelected } = useBandeja()
 
    return (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 p-7">
            <div className="flex flex-col justify-center items-start gap-3 h-42 rounded-lg bg-gray-100 p-3">
                <div
                    className={`${isSelected === 'Bandeja' ? 'bg-white' : 'bg-gray-100 border-gray-300 border-1'} flex flex-row justify-start items-center gap-2 rounded-lg w-full px-3 cursor-pointer py-4`}
                    onClick={() => {
                        setIsSelected("Bandeja");
                        localStorage.setItem("isSelected", "Bandeja")
                        navigate("/panel/interesados");
                        dispatch(setPage(1))

                    }}
                >
                    <Mail size={17} />
                    <p className="text-black">Bandeja de entrada</p>
                </div>

                <div
                    className={`${isSelected === 'Eliminados' ? 'bg-white' : 'bg-gray-100 border-gray-300 border-1'} flex flex-row justify-start items-center gap-2 rounded-lg w-full px-3 cursor-pointer py-4`}
                    onClick={() => {
                        setIsSelected("Eliminados");
                        localStorage.setItem("isSelected", "Eliminados")
                        navigate("/panel/interesados");
                        dispatch(setPage(1))
                    }}
                >
                    <Trash2 size={17} />
                    <p className="text-black">Eliminados</p>
                </div>
            </div>

            <div className="col-span-1 lg:col-span-3">
                <Outlet />
            </div>
        </div>
    );
}
