import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface TipoPropiedadState {
    selectedTipos: string[];
}

const storedTipos = localStorage.getItem("selectedTipos");

const initialState: TipoPropiedadState = {
    selectedTipos: storedTipos ? JSON.parse(storedTipos) : [],
}

const tipoPropiedadSlice = createSlice({
    name: 'tipos',
    initialState,
    reducers: {
        toggleTipo: (state, action: PayloadAction<string>) => {
            const nombre = action.payload;
            if (state.selectedTipos.includes(nombre)) {
                state.selectedTipos = state.selectedTipos.filter((n) => n !== nombre);
            } else {
                state.selectedTipos.push(nombre);
            }
            localStorage.setItem("selectedTipos", JSON.stringify(state.selectedTipos));
        },
        clearTipos: (state) => {
            state.selectedTipos = [];
            localStorage.removeItem("selectedTipos");
        },
    },
})

export const { toggleTipo, clearTipos } = tipoPropiedadSlice.actions;

export default tipoPropiedadSlice.reducer