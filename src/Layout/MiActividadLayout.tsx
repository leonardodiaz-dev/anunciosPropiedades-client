import { useEffect, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";

type selectedType = 'mis-contactos' | 'favoritos'

export default function MiActividadLayout() {

    const navigate = useNavigate()
    const [selected, setSelected] = useState<selectedType>('mis-contactos')
    const location = useLocation();
    useEffect(() => {

        const lastPart = location.pathname.split("/").pop();
        if (lastPart) setSelected(lastPart as selectedType)

    }, [location])

    return (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 p-7">
            <div className="flex flex-col justify-center items-start gap-3 h-42 rounded-lg bg-gray-100 p-3">
                <div
                    className={`${selected === 'mis-contactos' ? 'bg-white' : 'bg-gray-100 border-gray-300 border-1'} flex flex-row justify-start items-center gap-2 rounded-lg w-full px-3 cursor-pointer py-4`}
                    onClick={() => {
                        setSelected('mis-contactos')
                        navigate(`/panel/mi-actividad/mis-contactos`);

                    }}
                >
                    <p className="text-black">Mis contactos</p>
                </div>

                <div
                    className={`${selected === 'favoritos' ? 'bg-white' : 'bg-gray-100 border-gray-300 border-1'} flex flex-row justify-start items-center gap-2 rounded-lg w-full px-3 cursor-pointer py-4`}
                    onClick={() => {
                        setSelected("favoritos")
                        navigate(`/panel/mi-actividad/favoritos`);
                    }}
                >
                    <p className="text-black">Favoritos</p>
                </div>
            </div>

            <div className="col-span-1 lg:col-span-3">
                <Outlet />
            </div>
        </div>
    )
}