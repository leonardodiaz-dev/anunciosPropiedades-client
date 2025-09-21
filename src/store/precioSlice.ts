import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

interface PrecioStore {
    moneda : 'Soles' | 'Dolares'
    minPrecio: number | ""
    maxPrecio: number | ""
}

const minPrecioStore = localStorage.getItem("minPrecio")
const maxPrecioStore = localStorage.getItem("maxPrecio")

const initialState:PrecioStore = {
    moneda: 'Soles',
    minPrecio: minPrecioStore ? JSON.parse(minPrecioStore) : "",
    maxPrecio: maxPrecioStore ? JSON.parse(maxPrecioStore) : ""
}

const precioSlice = createSlice({
    name:"precios",
    initialState,
    reducers:{
        setMinPrecio : (state,action:PayloadAction<number | "">) => {
            state.minPrecio = action.payload
            localStorage.setItem("minPrecio",JSON.stringify(state.minPrecio))
        },
        setMaxPrecio:(state,action:PayloadAction<number | "">) => {
            state.maxPrecio = action.payload
            localStorage.setItem("maxPrecio",JSON.stringify(state.maxPrecio))
        },
        setMoneda:(state,action:PayloadAction<"Soles" | "Dolares">) => {
            state.moneda = action.payload
        }
    }
})

export const { setMinPrecio,setMaxPrecio,setMoneda } = precioSlice.actions

export default precioSlice.reducer