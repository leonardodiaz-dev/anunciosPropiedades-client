import type { AxiosError } from "axios";
import type { Mensaje, MensajeForm, MensajePaginate, PropiedadInteresadasPaginate } from "../interfaces/mensaje";
import apiPublic from "./apiPublic";
import type { ApiError } from "../interfaces/apiError";
import apiPrivate from "./apiPrivate";

export const createMensaje = async (mensaje: MensajeForm): Promise<Mensaje> => {

    try {
        const response = await apiPublic.post("/mensajes", mensaje)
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

export const listarMensajesByUsuario = async (id: number, page: number, limit: number, estado: boolean): Promise<MensajePaginate> => {
    try {
        const response = await apiPrivate.get(`/mensajes/listar-by-usuario/${id}?page=${page}&limit=${limit}&estado=${estado}`);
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

export const updateEstadoMensajes = async (ids: number[], estado: boolean): Promise<string> => {
    try {
        const response = await apiPrivate.patch(`/mensajes`, { ids, estado })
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

export const getMensajeById = async (id: number): Promise<Mensaje> => {

    try {
        const response = await apiPrivate.get(`/mensajes/${id}`)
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

export const eliminarDefinitivamenteMensajes = async (ids: number[]): Promise<string> => {
    try {
        const response = await apiPrivate.delete("/mensajes", {
            data: { ids }
        });
        return response.data;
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

export const actualizarEstadoLeido = async (id: number): Promise<string> => {
    try {
        const response = await apiPrivate.patch(`/mensajes/actualizar-estado/${id}`)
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

export const getPropiedadesInteresadasByUsuarioId = async (id: number,page:number) :Promise<PropiedadInteresadasPaginate> => {
    try {
        const response = await apiPrivate.get(`/mensajes/propiedades-interesado/${id}?page=${page}`)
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
