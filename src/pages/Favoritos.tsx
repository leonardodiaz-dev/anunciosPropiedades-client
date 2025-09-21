import { useEffect, useState } from "react"
import type { Propiedad } from "../interfaces/propiedad"
import { useAuth } from "../context/AuthContext"
import ListaPropiedades from "../components/Buscar/ListaPropiedades"
import { listarPropiedadesFavoritas } from "../services/favoritos"
import PropiedadCard from "../components/Buscar/PropiedadCard"
import Pagination from "../components/Buscar/pagination"
import { useSearchParams } from "react-router-dom"
import SkeletonCards from "../components/common/SkeletonsCards"

const Favoritos = () => {

  const [propiedades, setPropiedades] = useState<Propiedad[] | null>(null)
  const [currentPage, setCurrentPage] = useState<number>(0);
  const [totalPages, setTotalPages] = useState<number>(0)
  const [searchParams] = useSearchParams();
  const { user } = useAuth()
  const pageParam = Number(searchParams.get("page")) || 1;

  const fetchPropiedadesFavoritas = async () => {
    if (user?.id_usuario) {
      const res = await listarPropiedadesFavoritas(user?.id_usuario, pageParam)
      setPropiedades(res.data)
      setTotalPages(res.totalPages)
      setCurrentPage(res.page)
    }
  }

  useEffect(() => {

    fetchPropiedadesFavoritas()

  }, [user?.id_usuario, searchParams])

  return (
    <div className="flex flex-col justify-center items-center gap-5">
      <h2 className="text-xl font-semibold">Favoritos</h2>
      {
        !propiedades ? (
          <SkeletonCards count={3} />
        ) : propiedades && propiedades.length > 0 ? (
          <ListaPropiedades propiedades={propiedades} ItemComponent={PropiedadCard} />
        ) : (
          <div className="flex items-center justify-center h-96 p-5">
            <p >No tienes propiedades favoritas.Guarda las propiedades que te gustan.</p>
          </div>
        )
      }
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        searchParams={searchParams}
        basePath={`/panel/mi-actividad/favoritos`}
      />
    </div>
  )
}

export default Favoritos