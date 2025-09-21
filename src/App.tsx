
import './App.css'
import Inicio from "./pages/Inicio"
import { Route, Routes } from "react-router-dom"
import PublicLayout from "./Layout/PublicLayout"
import Login from './pages/Login'
import Registro from './pages/Registro'
import { AuthProvider } from './context/AuthContext'
import Publicar from './pages/Publicar'
import PanelLayout from './Layout/PanelLayout'
import ProtectedRoute from './components/Login/ProtectedRoute'
import Propiedad from './pages/Propiedad'
import Buscar from './pages/Buscar'
import MisAvisos from './pages/MisAvisos'
import Interesados from './pages/Interesados'
import InteresadosLayout from './Layout/InteresadosLayout'
import DetalleInteresado from './components/Interesados/DetalleInteresado'
import { BandejaProvider } from './context/BandejaContext'
import { ToastProvider } from './context/ToastProvider'
import MiActividadLayout from './Layout/MiActividadLayout'
import MisContactos from './pages/MisContactos'
import Favoritos from './pages/Favoritos'
import MiCuentaLayout from './Layout/MiCuentaLayout'
import Datos from './pages/Datos'
import CambiarContrasena from './pages/CambiarContrasena'

const App = () => {
  return (
    <>
      <AuthProvider>
        <ToastProvider>
          <BandejaProvider>
            <Routes>
              <Route path="/" element={<PublicLayout />}>
                <Route index element={<Inicio />} />
                <Route path='propiedad/:slug' element={<Propiedad />} />
                <Route path='buscar/:tipoOperacion' element={<Buscar />} />
              </Route>
              <Route path='/login' element={<Login />} />
              <Route path='/register' element={<Registro />} />
              <Route path='/panel' element={
                <ProtectedRoute>
                  <PanelLayout />
                </ProtectedRoute>}>
                <Route path='publicar' element={<Publicar />} />
                <Route path='mis-avisos' element={<MisAvisos />} />
                <Route path="interesados" element={<InteresadosLayout />}>
                  <Route index element={<Interesados />} />
                  <Route path=":id" element={<DetalleInteresado />} />
                </Route>
                <Route path='mi-actividad' element={<MiActividadLayout />}>
                  <Route path='mis-contactos' element={<MisContactos />} />
                  <Route path='favoritos' element={<Favoritos />} />
                </Route>
                <Route path='configuracion' element={<MiCuentaLayout />}>
                  <Route path='datos' element={<Datos />} />
                  <Route path='password' element={<CambiarContrasena />}  />
                </Route>
              </Route>
            </Routes>
          </BandejaProvider>
        </ToastProvider>
      </AuthProvider>

    </>
  )
}

export default App