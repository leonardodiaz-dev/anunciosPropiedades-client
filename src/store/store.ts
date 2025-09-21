import { configureStore } from '@reduxjs/toolkit'
import tipoPropiedadReducer from './tipoPropiedadSlice'
import dormitoriosSlice from './dormitorioSlice'
import preciosSlice from './precioSlice'
import ubicacionSlice from './ubicacionSlice'
import mensajeSlice from './mensajeSlice'
import propiedadSlice from './propiedadSlice'

export const store = configureStore({
  reducer: {
    tipos:tipoPropiedadReducer,
    dormitorios:dormitoriosSlice,
    precios:preciosSlice,
    ubicacion:ubicacionSlice,
    mensajes:mensajeSlice,
    propiedades:propiedadSlice
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch