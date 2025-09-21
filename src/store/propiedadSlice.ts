import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { Propiedad } from "../interfaces/propiedad";
import { actualizarStatusArchivarPropiedades, getPropiedadesByUsuario } from "../services/propiedad";

interface PropiedadStore {
    propiedades: Propiedad[]
    status: "idle" | "loading" | "succeeded" | "failed";
    error: string | null;
    page: number;
    totalPages: number;
    total: number;
}

const initialState: PropiedadStore = {
    propiedades: [],
    status: "idle",
    error: null,
    page: 1,
    totalPages: 1,
    total: 0,
}

export const fetchPropiedadesByUsuario =
    createAsyncThunk("propiedades/dadesByUsuario",
        async ({ id, page = 1, status = "", search = "" }: { id: number, page: number, status: string, search?: string }, { rejectWithValue }) => {
            try {
                const response = await getPropiedadesByUsuario({
                    id,
                    page,
                    status,
                    search
                })
                return response
            } catch (error) {
                if (error instanceof Error) {
                    return rejectWithValue(error.message);
                }
                return rejectWithValue("Error desconocido");
            }
        })

export const updateEstadoArchivarPropiedades =
    createAsyncThunk("propiedades/updateEstadoArchivarPropiedades",
        async ({ ids, status }: { ids: number[], status: boolean }, { rejectWithValue }) => {
            try {
                await actualizarStatusArchivarPropiedades(ids, status)
                return { ids, status }
            } catch (error) {
                if (error instanceof Error) {
                    return rejectWithValue(error.message);
                }
                return rejectWithValue("Error desconocido");
            }
        })

const propiedadSlice = createSlice({
    name: "propiedades",
    initialState,
    reducers: {

    },
    extraReducers(builder) {
        builder
            .addCase(fetchPropiedadesByUsuario.pending, (state) => {
                state.status = "loading";
            })
            .addCase(fetchPropiedadesByUsuario.fulfilled, (state, action) => {
                state.status = 'succeeded'
                state.propiedades = action.payload.data
                state.total = action.payload.total
                state.totalPages = action.payload.totalPages
            })
            .addCase(updateEstadoArchivarPropiedades.fulfilled, (state, action) => {
                state.status = 'succeeded'
                if (!state.propiedades) return
                state.propiedades = state.propiedades?.map(p =>
                    action.payload.ids.includes(p.id_propiedad ?? -1) ?
                        ({ ...p, archivado: action.payload.status }) : p)
            })
            .addCase(fetchPropiedadesByUsuario.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message ?? "Error desconocido";
            });
    },
})

export default propiedadSlice.reducer