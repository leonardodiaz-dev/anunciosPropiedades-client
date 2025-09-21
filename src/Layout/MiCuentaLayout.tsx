import { useEffect, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";

type selectedType = 'datos' | 'password'

export default function MiCuentaLayout() {

    const navigate = useNavigate()
    const [selected, setSelected] = useState<selectedType>('datos')
    const location = useLocation();

    useEffect(() => {

        const lastPart = location.pathname.split("/").pop();
        if (lastPart) setSelected(lastPart as selectedType)

    }, [location])

    return (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 p-7">
            <div className="flex flex-col justify-center items-start gap-3 h-42 rounded-lg bg-gray-100 p-3">
                <div
                    className={`${selected === 'datos' ? 'bg-white' : 'bg-gray-100 border-gray-300 border-1'} flex flex-row justify-start items-center gap-2 rounded-lg w-full px-3 cursor-pointer py-4`}
                    onClick={() => {
                        setSelected('datos')
                        navigate(`/panel/configuracion/datos`);

                    }}
                >
                    <p className="text-black">Datos</p>
                </div>

                <div
                    className={`${selected === 'password' ? 'bg-white' : 'bg-gray-100 border-gray-300 border-1'} flex flex-row justify-start items-center gap-2 rounded-lg w-full px-3 cursor-pointer py-4`}
                    onClick={() => {
                        setSelected("password")
                        navigate(`/panel/configuracion/password`);
                    }}
                >
                    <p className="text-black">Cambiar contraseña</p>
                </div>
            </div>

            <div className="col-span-1 lg:col-span-3">
                <Outlet />
            </div>
        </div>
    )
}