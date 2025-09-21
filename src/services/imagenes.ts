import type { AxiosError } from "axios";
import apiPublic from "./apiPublic"
import type { ApiError } from "../interfaces/apiError";

export const uploadImagen = async (formData:FormData): Promise<void> => {
    try {
        await apiPublic.post("/imagenes", formData, {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        })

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