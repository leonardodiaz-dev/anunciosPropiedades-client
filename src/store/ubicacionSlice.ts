import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import type { ResultadoUbicacion } from "../interfaces/distrito"

interface UbicacionState {
    ubicacion:ResultadoUbicacion | null
}

const busquedaStore = localStorage.getItem("busqueda")

const initialState:UbicacionState = {
    ubicacion: busquedaStore ? JSON.parse(busquedaStore) : null
}

const ubicicacionSlice = createSlice({
    name:"ubicacion",
    initialState,
    reducers:{
        setUbicacion:(state,action:PayloadAction<ResultadoUbicacion | null>) => {
            state.ubicacion = action.payload
            localStorage.setItem("busqueda",JSON.stringify(state.ubicacion))
        }
    }
})

export const { setUbicacion } = ubicicacionSlice.actions

export default ubicicacionSlice.reducer