import type { AxiosError } from "axios"
import type { Caracteristica } from "../interfaces/caracteristica"
import apiPublic from "./apiPublic"
import type { ApiError } from "../interfaces/apiError"

export const getAllCaracteristicas = async (): Promise<Caracteristica[]> => {
    try {
        const response = await apiPublic.get("/caracteristicas/listar")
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

export const asignarCaracteristicas = async (caracteristicas: Caracteristica[], id: number) => {
    try {
        const response = await apiPublic.post(`/caracteristicas/${id}/asignar`, {
            caracteristicas,
            id
        })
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