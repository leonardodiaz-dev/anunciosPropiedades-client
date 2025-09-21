import type { Caracteristica } from "./caracteristica";
import type { Departamento } from "./departamento";
import type { Distrito } from "./distrito";
import type { Imagen } from "./imagen";
import type { Provincia } from "./provincia";
import type { TipoPropiedad } from "./tipoPropiedad";

export interface Propiedad {
  id_propiedad?: number;
  titulo: string;
  slug?: string;
  descripcion: string;
  precio: number;
  direccion: string;
  area_construida?: number | null;
  archivado:boolean;
  area_total: number;
  antiguedad?: number | null;
  dormitorios?: number | null;
  banos?: number | null;
  tipo_moneda: 'Soles' | 'Dolares';
  tipo_operacion: string;
  createdAt?: string;
  usuarioId: number;
  tipoPropiedadId: number;
  distritoId: number;

  usuario?: any;
  mensajes?: any[];
  departamentoId?:number;
  provinciaId?:number;
  tipoPropiedad?: TipoPropiedad;
  imagenesFile: File[];
  imagenesEliminar?: number[];
  imagenes: Imagen[]
  caracteristicas: Caracteristica[];
  favoritos?: any[];
  distrito?: Distrito;
  departamento?: Departamento
  provincia?: Provincia
  CaracteristicaPropiedad?: any[];
}

export interface PropiedadPaginate {
  total: number;
  page: number;
  limit:number;
  totalPages:number;
  data:Propiedad[];
}

export type FormPropiedad = Omit<
  Propiedad,
  | "id_propiedad"
  | "slug"
  | "archivado"
  | "usuarioId"
  | "createdAt"
  | "updatedAt"
  | "tipoPropiedad"
  | "CaracteristicaPropiedad"
>;


