import type { AxiosError } from "axios";
import type { Contrasena, FormDatos, LoginUser, User } from "../interfaces/user";
import apiPublic from "./apiPublic";
import type { ApiError } from "../interfaces/apiError";
import apiPrivate from "./apiPrivate";

type Mensage = {
    message:string
}

export const createUser = async (user: User): Promise<User> => {
    try {
        const response = await apiPublic.post("/usuarios/register", user)
        return response.data
    } catch (err) {
        const error = err as AxiosError<ApiError>;

        if (error.response) {
            console.error("Error de validación:", error.response.data);
            throw error.response.data;
        } else {
            console.error("Error inesperado:", error.message);
            throw { message: error.message } as ApiError;
        }
    }
}

export const editUser = async (id:number,formDatos:FormDatos):Promise<User> => {
    try {
        const response = await apiPrivate.put(`/usuarios/${id}`,formDatos)
        return response.data
    } catch (err) {
         const error = err as AxiosError<ApiError>;

        if (error.response) {
            console.error("Error de validación:", error.response.data);
            throw error.response.data;
        } else {
            console.error("Error inesperado:", error.message);
            throw { message: error.message } as ApiError;
        }
    }
}

export const cambiarContrasena = async (id:number,contrasena:Contrasena):Promise<Mensage> =>{
    try {
        const response = await apiPrivate.patch(`/usuarios/cambiar-contrasena/${id}`,contrasena)
        return response.data
    } catch (err) {
         const error = err as AxiosError<ApiError>;

        if (error.response) {
            console.error("Error de validación:", error.response.data);
            throw error.response.data;
        } else {
            console.error("Error inesperado:", error.message);
            throw { message: error.message } as ApiError;
        }
    }
}

export const loginUser = async ({ email, contrasena }: Pick<User, "email" | "contrasena">):Promise<LoginUser> => {
    try {
        const response = await apiPublic.post("/usuarios/login", { email, contrasena })
        return response.data
    } catch (err) {
        const error = err as AxiosError<ApiError>;

        if (error.response) {
            console.error("Error de validación:", error.response.data);
            throw error.response.data;
        } else {
            console.error("Error inesperado:", error.message);
            throw { message: error.message } as ApiError;
        }
    }
}

