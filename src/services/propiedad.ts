import type { AxiosError } from "axios";
import type { Propiedad, PropiedadPaginate } from "../interfaces/propiedad";
import apiPrivate from "./apiPrivate";
import type { ApiError } from "../interfaces/apiError";
import apiPublic from "./apiPublic";

export const createPropiedad = async (formData: FormData): Promise<Propiedad> => {
    try {
        const response = await apiPrivate.post("/propiedades", formData,
            {
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            }
        )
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

export const updatePropiedad = async (formData: FormData,id:number): Promise<Propiedad> => {
    try {
        const response = await apiPrivate.put(`/propiedades/${id}`, formData,
            {
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            }
        )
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

export const getAllPropiedades = async (filters: {
    tipo_operacion?: string;
    precioMin?: number;
    precioMax?: number;
    minDorm?: number;
    maxDorm?: number;
    ubicacionId?: string;
    tipos_propiedades?: string[];
    moneda?: string
    page?: number;
    limit?: number;
}): Promise<PropiedadPaginate> => {
    try {

        const params = new URLSearchParams();

        if (filters.tipo_operacion) params.append("tipo_operacion", filters.tipo_operacion);
        if (filters.precioMin) params.append("precioMin", String(filters.precioMin));
        if (filters.precioMax) params.append("precioMax", String(filters.precioMax));
        if (filters.minDorm) params.append("minDorm", String(filters.minDorm));
        if (filters.maxDorm) params.append("maxDorm", String(filters.maxDorm));
        if (filters.moneda) params.append("tipoMoneda", String(filters.moneda));
        if (filters.ubicacionId) params.append("ubicacionId", String(filters.ubicacionId));
        if (filters.tipos_propiedades) params.append("tipos_propiedades", String(filters.tipos_propiedades));
        if (filters.page) params.append("page", String(filters.page));
        if (filters.limit) params.append("limit", String(filters.limit));

        const response = await apiPublic.get(`/propiedades?${params.toString()}`);
        return response.data;
    } catch (error) {
        console.error("Error al obtener propiedades", error);
        throw error;
    }
};

export const getPropiedadBySlug = async (slug: string): Promise<Propiedad> => {
    try {
        const response = await apiPublic.get(`/propiedades/by-slug/${slug}`)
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

export const getPropiedadById = async (id: number): Promise<Propiedad> => {
    try {
        const response = await apiPublic.get(`/propiedades/by-id/${id}`)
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

export const getPropiedadesByUsuario = async (filters: {
    id: number,
    status?: string
    page: number,
    search?:string
}): Promise<PropiedadPaginate> => {
    try {
        const params = new URLSearchParams();
        if (filters.status) params.append("status", String(filters.status))
        params.append("page",String(filters.page))
        if(filters.search) params.append("search",String(filters.search))
        const response = await apiPrivate.get(`/propiedades/listar-by-user/${filters.id}?${params.toString()}`)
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

export const actualizarStatusArchivarPropiedades = async (ids: number[],status:boolean): Promise<string> => {
    try {
       const response = await apiPrivate.patch("/propiedades/archivar", { ids,status })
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

export const getPropiedadesRecomendadas = async ():Promise<Propiedad[]> => {
    try {
        const response = await apiPublic.get("/propiedades/recomendadas")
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