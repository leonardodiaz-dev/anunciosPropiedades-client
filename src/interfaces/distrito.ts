import type { Provincia } from "./provincia"

export interface Distrito {
    id_distrito:number
    nombre:string
    provincia:Provincia
}

export type ResultadoUbicacion = {
  id: string;
  label: string; 
  tipo: 'departamento' | 'distrito' | 'provincia'
};