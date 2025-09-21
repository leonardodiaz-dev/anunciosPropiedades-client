import type { AxiosError } from "axios";
import type { TipoPropiedad } from "../interfaces/tipoPropiedad";
import apiPublic from "./apiPublic";
import type { ApiError } from "../interfaces/apiError";

export const getAllTipoPropiedad = async (): Promise<TipoPropiedad[]> => {
    try {
        const response = await apiPublic.get("/tipo-propiedades/listar")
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