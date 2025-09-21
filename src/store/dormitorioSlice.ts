import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface DormitoriosState {
    minDorm: number | "";
    maxDorm: number | "";
}

const storeMinDorm = localStorage.getItem("minDorm")
const storeMaxDorm = localStorage.getItem("maxDorm")

const initialState: DormitoriosState = {
    minDorm: storeMinDorm ? JSON.parse(storeMinDorm) : "",
    maxDorm: storeMaxDorm ? JSON.parse(storeMaxDorm) : "",
};

const dormitoriosSlice = createSlice({
    name: "dormitorios",
    initialState,
    reducers: {
        setMinDorm: (state, action: PayloadAction<number | "">) => {
            state.minDorm = action.payload;
            localStorage.setItem("minDorm", JSON.stringify(state.minDorm))
        },
        setMaxDorm: (state, action: PayloadAction<number | "">) => {
            state.maxDorm = action.payload;
            localStorage.setItem("maxDorm", JSON.stringify(state.maxDorm))
        },
    },
});

export const { setMinDorm ,setMaxDorm } = dormitoriosSlice.actions;

export default dormitoriosSlice.reducer