import { useEffect, useState } from 'react';
import type { Propiedad } from '../../interfaces/propiedad'
import { listarFavoritos } from '../../services/favoritos';
import type { Favorito } from '../../interfaces/favorito';
import { useAuth } from '../../context/AuthContext';

type Props = {
  propiedades: Propiedad[] | null;
  ItemComponent: React.ComponentType<{ propiedad: Propiedad, favoritos: Favorito[] }>;
}

const ListaPropiedades = ({ propiedades, ItemComponent }: Props) => {

  const [favoritos, setFavoritos] = useState<Favorito[]>([])
  const { user } = useAuth()

  useEffect(() => {
    const fetchFavoritos = async () => {
      const res = await listarFavoritos(user?.id_usuario ?? 0)
      setFavoritos(res)
    }
    fetchFavoritos()
  }, [user?.id_usuario])

  return (
    <div className='flex flex-col justify-center items-center w-full sm:w-5/6 gap-3'>
      {propiedades?.map(p => (
        <ItemComponent key={p.id_propiedad} propiedad={p} favoritos={favoritos} />
      ))}
    </div>
  )
}

export default ListaPropiedades