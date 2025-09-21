import type { AxiosError } from "axios";
import type { ApiError } from "../interfaces/apiError";
import type { Favorito, PropiedadFavoritoPaginate } from "../interfaces/favorito";
import apiPrivate from "./apiPrivate";
import apiPublic from "./apiPublic";

export const toggleFavorito = async (propiedadId: number, usuarioId: number): Promise<Favorito> => {

    try {
        const response = await apiPrivate.post("/favoritos", { usuarioId, propiedadId })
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

export const listarFavoritos = async (id: number): Promise<Favorito[]> => {
    try {
        const response = await apiPublic.get(`/favoritos/${id}`)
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

export const listarPropiedadesFavoritas = async (id:number,page:number):Promise<PropiedadFavoritoPaginate> => {
    try {
        const response = await apiPrivate.get(`/favoritos/listar-propiedades/${id}?page=${page}`)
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