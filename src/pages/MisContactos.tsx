import { useEffect, useState } from "react"
import ListaPropiedades from "../components/Buscar/ListaPropiedades"
import type { Propiedad } from "../interfaces/propiedad"
import { getPropiedadesInteresadasByUsuarioId } from "../services/mensajes"
import { useAuth } from "../context/AuthContext"
import PropiedadContacto from "../components/MisContactos/PropiedadContacto"
import { useSearchParams } from "react-router-dom"
import Pagination from "../components/Buscar/pagination"
import SkeletonCards from "../components/common/SkeletonsCards"

const MisContactos = () => {

  const [propiedades, setPropiedades] = useState<Propiedad[] | null>(null)
  const { user } = useAuth()
  const [currentPage, setCurrentPage] = useState<number>(0);
  const [totalPages, setTotalPages] = useState<number>(0)
  const [searchParams] = useSearchParams();
  const pageParam = Number(searchParams.get("page")) || 1;

  const fetchPropiedadesInteresadas = async () => {
    if (user?.id_usuario) {
      const res = await getPropiedadesInteresadasByUsuarioId(user.id_usuario, pageParam)
      setPropiedades(res.data)
      setCurrentPage(res.page)
      setTotalPages(res.page)
    }
  }

  useEffect(() => {

    fetchPropiedadesInteresadas()

  }, [user?.id_usuario, searchParams])

  return (
    <div className="flex flex-col justify-center items-center gap-5">
      <h2 className="text-xl font-semibold">Mis contactos</h2>
      {
        !propiedades ? (
          <SkeletonCards count={3} />
        ) : propiedades.length > 0 ? (
          <ListaPropiedades propiedades={propiedades} ItemComponent={PropiedadContacto} />
        ) : (
          <div className="flex items-center justify-center h-96 p-5">
            <p>Todavía no tienes contactos. Cuando envíes un mensaje a un anuncio, aparecerá aquí.</p>
          </div>
        )
      }
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        searchParams={searchParams}
        basePath={`/panel/mi-actividad/mis-contactos`}
      />
    </div>
  )
}

export default MisContactos