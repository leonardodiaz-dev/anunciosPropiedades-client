import { useState, useContext, useEffect } from "react"
import { useNavigate, Outlet } from "react-router-dom"
import { AuthContext } from "../context/AuthContext"
import { User, AlignJustify, FileText, Users, Clock } from "lucide-react"

const PanelLayout = () => {
    const navigate = useNavigate()
    const [open, setOpen] = useState<boolean>(false)
    const [menuOpen, setMenuOpen] = useState<boolean>(false)
    const { isAuthenticated, user, logout } = useContext(AuthContext)
    let timeoutId: ReturnType<typeof setTimeout>

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) {
                setMenuOpen(false)
            }
        }
        window.addEventListener("resize", handleResize)
        return () => window.removeEventListener("resize", handleResize)
    }, [])

    const handleNavigate = (path: string) => {
        navigate(path)
        setMenuOpen(false) 
        setOpen(false)
    }

    return (
        <>
            <div className="flex flex-row justify-between items-center p-4 border-b border-gray-300">
                
                <div className="flex flex-row justify-center items-center gap-3">
                    <p
                        className="text-xl font-bold text-blue-600 cursor-pointer mr-5"
                        onClick={() => handleNavigate("/")}
                    >
                        Inmoblia
                    </p>

                    <div className="hidden md:flex flex-row gap-5">
                        <p className="font-semibold text-md cursor-pointer" onClick={() => handleNavigate("/panel/mis-avisos")}>Mis avisos</p>
                        <p className="font-semibold text-md cursor-pointer" onClick={() => handleNavigate("/panel/interesados")}>Interesados</p>
                        <p className="font-semibold text-md cursor-pointer" onClick={() => handleNavigate("/panel/mi-actividad/mis-contactos")}>Mi actividad</p>
                    </div>
                </div>

                <div className="flex flex-row justify-center items-center gap-3">
                    <button
                        className="border text-md rounded-lg px-3 py-2 border-gray-300 font-semibold cursor-pointer hidden md:block"
                        onClick={() => handleNavigate("/panel/publicar")}
                    >
                        Publicar
                    </button>

                    {isAuthenticated ? (
                        <div
                            className="relative hidden md:inline-block text-left"
                            onMouseEnter={() => {
                                clearTimeout(timeoutId)
                                setOpen(true)
                            }}
                            onMouseLeave={() => {
                                timeoutId = setTimeout(() => setOpen(false), 200)
                            }}
                        >
                            <button className="flex items-center justify-center cursor-pointer w-10 h-10 bg-blue-600 text-white rounded-full shadow-md hover:bg-blue-700 transition">
                                {user?.nombre ? user.nombre[0].toUpperCase() : <User size={20} />}
                            </button>

                            {open && (
                                <div className="absolute right-0 mt-2 w-44 bg-white shadow-lg rounded-md border border-gray-200 z-10">
                                    <ul className="py-2 text-sm text-gray-700">
                                        <li className="px-3 py-2">
                                            <span className="block px-4 py-2 font-semibold text-black">
                                                {user?.nombre} {user?.apellidos}
                                            </span>
                                            <hr className="border-t border-gray-300 my-2" />
                                        </li>
                                        <li className="px-3 py-2">
                                            <span className="block px-4 py-2 font-medium text-gray-600 hover:bg-gray-200 cursor-pointer"
                                                onClick={() => handleNavigate("/panel/mis-avisos")}>
                                                Mis avisos
                                            </span>
                                        </li>
                                        <li className="px-3 py-2">
                                            <span className="block px-4 py-2 font-medium text-gray-600 hover:bg-gray-200 cursor-pointer"
                                                onClick={() => handleNavigate("/panel/interesados")}>
                                                Interesados
                                            </span>
                                        </li>
                                        <li className="px-3 py-2">
                                            <span className="block px-4 py-2 font-medium cursor-pointer text-gray-600 hover:bg-gray-200"
                                                onClick={() => handleNavigate("/panel/mi-actividad/mis-contactos")}>
                                                Mi actividad
                                            </span>
                                            <hr className="border-t border-gray-300 mt-2" />
                                        </li>
                                        <li className="px-3 py-2">
                                            <span className="block px-4 py-2 font-medium cursor-pointer text-gray-600 hover:bg-gray-200"
                                                onClick={() => handleNavigate("/panel/configuracion/datos")}>
                                                Mi cuenta
                                            </span>
                                            <hr className="border-t border-gray-300 my-2" />
                                        </li>
                                        <li className="px-3 py-2">
                                            <a onClick={logout} className="block px-4 py-2 hover:bg-gray-100 cursor-pointer">
                                                Logout
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                            )}
                        </div>
                    ) : (
                        <button
                            className="border text-md rounded-lg px-3 py-2 border-gray-300 font-semibold cursor-pointer hidden md:block"
                            onClick={() => handleNavigate("/login")}
                        >
                            Ingresar
                        </button>
                    )}
                    <AlignJustify className="w-8 h-8 md:hidden cursor-pointer"
                        onClick={() => setMenuOpen(true)}
                    />

                </div>
            </div>

            {menuOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-40">
                    <div className="fixed inset-0 bg-white flex flex-col justify-between z-50">

                        <div className="flex justify-between items-center p-4 border-b border-gray-200">
                            <div className="flex items-center gap-2">
                                <h2 className="text-xl font-bold text-blue-600">Inmoblia</h2>
                            </div>
                            <AlignJustify
                                className="w-8 h-8 cursor-pointer"
                                onClick={() => setMenuOpen(false)}
                            />
                        </div>

                        <div className="flex-1 overflow-y-auto px-4 py-6">
                        
                            {isAuthenticated && (
                                <div className="flex flex-row items-center gap-3 border-b border-gray-200 pb-4 mb-4">
                                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-600 text-white font-bold">
                                        {user?.nombre ? user.nombre[0].toUpperCase() : <User size={20} />}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-gray-800">{user?.nombre} {user?.apellidos}</p>
                                    </div>
                                </div>
                            )}

                            <ul className="flex flex-col gap-4 text-gray-700 font-medium">
                                <li
                                    className="flex items-center gap-3 cursor-pointer hover:text-blue-600"
                                    onClick={() => handleNavigate("/panel/mis-avisos")}
                                >
                                    <FileText className="w-5 h-5" /> Mis avisos
                                </li>

                                <li
                                    className="flex items-center gap-3 cursor-pointer hover:text-blue-600"
                                    onClick={() => handleNavigate("/panel/interesados")}
                                >
                                    <Users className="w-5 h-5" /> Interesados
                                </li>

                                <li
                                    className="flex items-center gap-3 cursor-pointer hover:text-blue-600"
                                    onClick={() => handleNavigate("/panel/mi-actividad/mis-contactos")}
                                >
                                    <Clock className="w-5 h-5" /> Mi actividad
                                </li>

                                <hr className="my-2" />

                                <li className="cursor-pointer hover:text-blue-600"
                                    onClick={() => handleNavigate("/panel/configuracion/datos")}>
                                    Mi cuenta
                                </li>
                    
                                <hr className="my-2" />

                                <li className="cursor-pointer text-red-500 hover:text-red-700"
                                    onClick={logout}>
                                    Cerrar sesión
                                </li>
                            </ul>
                        </div>

                        <div className="p-4 border-t border-gray-200">
                            <button
                                className="w-full py-3 text-white bg-blue-600 font-semibold rounded-lg shadow hover:bg-blue-700 transition"
                                onClick={() => handleNavigate("/panel/publicar")}
                            >
                                Publicar
                            </button>
                        </div>
                    </div>
                </div>
            )}


            <Outlet />
        </>
    )
}

export default PanelLayout
