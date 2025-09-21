import type { AxiosError } from "axios";
import type { ApiError } from "../interfaces/apiError";
import type { Visualizacion } from "../interfaces/visualizacion";
import apiPublic from "./apiPublic";
import apiPrivate from "./apiPrivate";

export const createVisualizacion = async (propiedadId: number): Promise<Visualizacion> => {

    try {
        const response = await apiPublic.post("/visualizaciones", { propiedadId })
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

interface Count {
    count: number
}

export const contarVisualizaciones = async (id: number): Promise<Count> => {
    try {
        const response = await apiPrivate.get(`/visualizaciones/${id}`)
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