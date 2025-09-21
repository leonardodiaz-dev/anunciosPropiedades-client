import type { Propiedad } from "./propiedad";

export interface Favorito {
    id_favorito:number
    usuarioId:number
    propiedadId:number
}

export interface PropiedadFavoritoPaginate {
  total: number;
  page: number;
  limit:number;
  totalPages:number;
  data:Propiedad[];
}