import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { Mensaje } from "../interfaces/mensaje";
import {
    actualizarEstadoLeido,
    eliminarDefinitivamenteMensajes,
    listarMensajesByUsuario,
    updateEstadoMensajes,
} from "../services/mensajes";

interface MensajeStore {
    mensajes: Mensaje[];
    mensajesById: Record<number, Mensaje>;
    status: "idle" | "loading" | "succeeded" | "failed";
    error: string | null;
    page: number;
    totalPages: number;
    total: number;
    limit: number;
}

const initialState: MensajeStore = {
    mensajes: [],
    mensajesById: {},
    status: "idle",
    error: null,
    page: 1,
    totalPages: 1,
    total: 0,
    limit: 10,
};

export const fetchMensajesByUsuario = createAsyncThunk(
    "mensajes/fetchMensajesByUsuario",async ({id,page = 1,limit = 10,estado,}: { id: number; page?: number; limit?: number; estado: boolean },
        { rejectWithValue }
    ) => {
        try {
            const response = await listarMensajesByUsuario(id, page, limit, estado);
            return response;
        } catch (error) {
            if (error instanceof Error) {
                return rejectWithValue(error.message);
            }
            return rejectWithValue("Error desconocido");
        }
    }
);

export const actualizarEstadoMensajes = createAsyncThunk(
    "mensajes/actualizarEstadoMensajes",
    async (
        { ids, estado }: { ids: number[]; estado: boolean },
        { rejectWithValue }
    ) => {
        try {
            await updateEstadoMensajes(ids, estado);
            return { ids, estado };
        } catch (error) {
            if (error instanceof Error) {
                return rejectWithValue(error.message);
            }
            return rejectWithValue("Error desconocido");
        }
    }
);

export const deleteDefinitivamenteMensaje = createAsyncThunk(
    "mensajes/deleteDefinitivamenteMensaje",
    async (ids: number[], { rejectWithValue }) => {
        try {
            await eliminarDefinitivamenteMensajes(ids);
            return ids;
        } catch (error) {
            if (error instanceof Error) {
                return rejectWithValue(error.message);
            }
            return rejectWithValue("Error desconocido");
        }
    }
);

export const updateEstadoLeido = createAsyncThunk(
    "mensajes/updateEstadoLeido",
    async (id: number, { rejectWithValue }) => {
        try {
            await actualizarEstadoLeido(id);
            return id;
        } catch (error) {
            if (error instanceof Error) {
                return rejectWithValue(error.message);
            }
            return rejectWithValue("Error desconocido");
        }
    }
);

const mensajeSlice = createSlice({
    name: "mensajes",
    initialState,
    reducers: {
        setPage(state, action) {
            state.page = action.payload;
        },
        setLimit(state, action) {
            state.limit = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchMensajesByUsuario.pending, (state) => {
                state.status = "loading";
            })
            .addCase(fetchMensajesByUsuario.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.mensajes = action.payload?.mensajes ?? [];
                state.mensajesById = {};
                state.mensajes.forEach(m => {
                    state.mensajesById[m.id_mensaje] = m;
                });
                state.page = action.payload?.page ?? 1;
                state.totalPages = action.payload?.totalPages ?? 1;
                state.total = action.payload?.total ?? 0;
            })

            .addCase(fetchMensajesByUsuario.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload as string;
            })
            .addCase(actualizarEstadoMensajes.fulfilled, (state, action) => {
                state.status = "succeeded";
                if (!action.payload) return;

                action.payload.ids.forEach(id => {
                    const mensaje = state.mensajesById[id];
                    if (mensaje) mensaje.estado = action.payload.estado;
                });
            })
            .addCase(deleteDefinitivamenteMensaje.fulfilled, (state, action) => {
                state.status = "succeeded";
                if (!action.payload) return;

                const idsToDelete = new Set(action.payload);

                state.mensajes = state.mensajes.filter((m) => !idsToDelete.has(m.id_mensaje));

                action.payload.forEach((id) => {
                    delete state.mensajesById[id];
                });
            })
            .addCase(updateEstadoLeido.fulfilled, (state, action) => {
                state.status = "succeeded";
                if (!action.payload) return;

                const mensaje = state.mensajesById[action.payload];
                if (mensaje) mensaje.isLeido = true;
            })
    },
});

export const { setPage, setLimit } = mensajeSlice.actions;
export default mensajeSlice.reducer;
