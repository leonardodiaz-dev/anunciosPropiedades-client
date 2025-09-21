import type { Propiedad } from "./propiedad"
import type { User } from "./user"

export interface Mensaje {
    id_mensaje:number
    mensaje:string
    estado?:boolean
    isLeido?:boolean
    remitente?:User
    remitenteId?:number
    contactoId?:number
    contacto?:Contacto
    destinatarioId:number
    propiedad:Propiedad
    propiedadId:number
    createdAt?:string
}

export type MensajeForm = Omit<Mensaje,"id_mensaje"|"estado"|"isLeido"|"remitente"|"propiedad">

export interface MensajePaginate {
    mensajes:Mensaje[]
    total:number
    page:number
    totalPages:number
}

export interface PropiedadInteresadasPaginate {
  total: number;
  page: number;
  limit:number;
  totalPages:number;
  data:Propiedad[];
}

interface Contacto {
    id_contacto:number
    nombre:string
    dni:string
    email:string
    telefono:string
}