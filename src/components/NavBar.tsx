import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom"
import { AuthContext } from "../context/AuthContext";
import { User } from "lucide-react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../store/store";
import { clearTipos } from "../store/tipoPropiedadSlice";
import { setMaxDorm, setMinDorm } from "../store/dormitorioSlice";
import { setMaxPrecio, setMinPrecio } from "../store/precioSlice";
import { setUbicacion, } from "../store/ubicacionSlice";

const NavBar = () => {

  const navigate = useNavigate()
  const [open, setOpen] = useState<boolean>(false);
  const { isAuthenticated, user, logout } = useContext(AuthContext)
  const dispatch = useDispatch<AppDispatch>()
  let timeoutId: ReturnType<typeof setTimeout>;

  const limpiarValores = () => {
    dispatch(clearTipos())
    dispatch(setMinDorm(""))
    dispatch(setMaxDorm(""))
    dispatch(setMinPrecio(""))
    dispatch(setMaxPrecio(""))
    dispatch(setUbicacion(null))
  }

  return (
    <div className="flex flex-row justify-between items-center p-4 border-b-1 border-b-gray-300">
      <div className="flex flex-row justify-center items-center gap-3">
        <p
          className="text-xl font-bold text-blue-600 cursor-pointer mr-5"
          onClick={() => {
            limpiarValores();
            navigate("/");
          }}
        >
          Inmoblia
        </p>
        <p className="text-md font-medium cursor-pointer"
          onClick={() => {
            limpiarValores()
            navigate("/buscar/alquiler")
          }}>Alquiler</p>
        <p className="text-md font-medium cursor-pointer"
          onClick={() => {
            limpiarValores()
            navigate("/buscar/venta")
          }}>Venta</p>
      </div>
      <div className="flex flex-row justify-center items-center gap-3">
        <button className="border-1 text-md rounded-lg px-3 py-2 border-gray-300 font-semibold cursor-pointer"
          onClick={() => navigate('/panel/publicar')}>Publicar</button>
        {
          isAuthenticated ? (
            <div className="relative inline-block text-left"
              onMouseEnter={() => {
                clearTimeout(timeoutId);
                setOpen(true);
              }}
              onMouseLeave={() => {
                timeoutId = setTimeout(() => setOpen(false), 200);
              }}
            >
              <button
                onClick={() => setOpen(!open)}
                className="flex items-center justify-center cursor-pointer w-10 h-10 bg-blue-600 text-white rounded-full shadow-md hover:bg-blue-700 transition"
              >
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
                        onClick={() => navigate('/panel/mis-avisos')}>
                        Mis avisos
                      </span>
                    </li>
                    <li className="px-3 py-2">
                      <span className="block px-4 py-2 font-medium cursor-pointer text-gray-600 hover:bg-gray-200"
                        onClick={() => navigate("/panel/interesados")}>
                        Interesados
                      </span>
                    </li>
                    <li className="px-3 py-2">
                      <span className="block px-4 py-2 font-medium cursor-pointer text-gray-600 hover:bg-gray-200"
                        onClick={() => {
                          navigate("/panel/mi-actividad/mis-contactos")
                          setOpen(false)
                        }}>
                        Mi actividad
                      </span>
                      <hr className="border-t border-gray-300 mt-2" />
                    </li>
                    <li className="px-3 py-2">
                      <span className="block px-4 py-2 font-medium cursor-pointer text-gray-600 hover:bg-gray-200"
                        onClick={() => {
                          navigate("/panel/configuracion/datos")
                          setOpen(false)
                        }}>
                        Mi cuenta
                      </span>
                      <hr className="border-t border-gray-300 my-2" />
                    </li>
                    <li className="px-3 py-2">
                      <a
                        onClick={logout}
                        className="block px-4 py-2 hover:bg-gray-100 cursor-pointer"
                      >
                        Logout
                      </a>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <button className="text-md text-white bg-blue-600 rounded-lg px-3 py-2 font-semibold cursor-pointer"
              onClick={() => navigate('/login')}>Ingresar</button>
          )
        }
      </div>
    </div>
  )
}

export default NavBar