export interface User {
    id_usuario:number
    nombre:string
    apellidos:string
    email:string
    dni:string
    celular:string
    tipo_usuario: 'Particular' | 'Agente'
    contrasena:string
}

export interface Contrasena{
    contrasena_actual:string
    nueva_contrasena:string
}

export type FormDatos = Omit<User,'id_usuario' | 'tipo_usuario' | 'contrasena'>

export interface LoginUser {
    message:string
    token:string
    expiresAt:number
    user:User
}