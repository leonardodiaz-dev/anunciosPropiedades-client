import type { NavigateFunction } from "react-router-dom";
import { Dropdown } from "./Dropdown"
import { useDispatch } from "react-redux";
import { setMaxPrecio, setMinPrecio, setMoneda } from "../../store/precioSlice";
import { useState } from "react";

type Props = {
    minPrecio: number | "";
    maxPrecio: number | "";
    moneda: "Soles" | "Dolares"
    navigate: NavigateFunction
    openDropdown: string;
    toggleDropdown: (dropdownName: string) => void;
    searchParams: URLSearchParams;
    tipoOperacion: string
}

const FiltroPrecio = ({ minPrecio, maxPrecio, moneda, navigate, openDropdown,
    toggleDropdown, searchParams, tipoOperacion }: Props) => {

    const dispatch = useDispatch()
    const [inputValueMin, setInputValueMin] = useState<string>("")
    const [error, setError] = useState<boolean>(false)
    const [inputValueMax, setInputValueMax] = useState<string>("")

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>, rango: string) => {
        const raw = e.target.value.replace(/,/g, "");
        const num = Number(raw);

        if (rango === "minimo") {
            setInputValueMin(raw);
            dispatch(setMinPrecio(isNaN(num) ? 0 : num));

            if (inputValueMax || maxPrecio) {
                if (num > Number(maxPrecio)) {
                    setError(true);
                } else {
                    setError(false);
                }
            }
        } else {
            setInputValueMax(raw);
            dispatch(setMaxPrecio(isNaN(num) ? 0 : num));

            if (inputValueMin || minPrecio) {
                if (num < Number(minPrecio)) {
                    setError(true);
                } else {
                    setError(false);
                }
            }
        }
    };

    const abreviarNumero = (numero: number | ""): string | undefined => {
        if (numero === "") return;

        if (numero >= 1_000_000_000) {
            return numero.toLocaleString("es-PE").split(",")[0] + "...";
        }
        if (numero >= 1_000_000) {
            return (numero / 1_000_000).toFixed(1).replace(/\.0$/, "") + "M";
        }
        if (numero >= 1_000) {
            return (numero / 1_000).toFixed(1).replace(/\.0$/, "") + "K";
        }
        return numero.toString();
    };

    const clear = () => {
        setInputValueMax("")
        setInputValueMin("")
        dispatch(setMaxPrecio(""))
        dispatch(setMinPrecio(""))
        setError(false)
    }

    const handleAplicar = () => {
        if (error) return clear()
            
        const newParams = new URLSearchParams(searchParams);
        if (moneda) newParams.set("moneda", moneda);
        if (minPrecio) {
            newParams.set("precioMin", String(minPrecio));
        }
        if (maxPrecio) {
            newParams.set("precioMax", String(maxPrecio));
        }
        navigate(`/buscar/${tipoOperacion}?${newParams.toString()}`);
        toggleDropdown("")
    }

    return (
        <Dropdown dropdownName="Precio" label={moneda || minPrecio || maxPrecio
            ? `Precio ${moneda ? `(${moneda})` : ""} ${abreviarNumero(minPrecio) || ""}${maxPrecio ? ` - ${abreviarNumero(maxPrecio)}` : ""}`
            : "Precio"} openDropdown={openDropdown} toggleDropdown={toggleDropdown}>
            <div className="absolute mt-2 z-10 w-64 bg-white border border-gray-200 rounded-lg shadow-lg p-4">
                <p className="text-sm font-semibold mb-2">Tipo de moneda</p>
                <ul className="flex flex-row items-start py-2 text-sm text-gray-700">
                    <li className="flex flex-row gap-2 p-3">
                        <input
                            type="radio"
                            className="w-4"
                            id="soles"
                            name="moneda"
                            value="Soles"
                            checked={moneda === "Soles"}
                            onChange={(e) => dispatch(setMoneda(e.target.value as "Soles"))}
                        />
                        <label htmlFor="soles">Soles</label>
                    </li>
                    <li className="flex flex-row gap-2 p-3">
                        <input
                            type="radio"
                            className="w-4"
                            id="dolares"
                            name="moneda"
                            value="Dolares"
                            checked={moneda === "Dolares"}
                            onChange={(e) => dispatch(setMoneda(e.target.value as "Dolares"))}
                        />
                        <label htmlFor="dolares">Dólares</label>
                    </li>
                </ul>

                <p className="text-sm font-semibold mt-3 mb-2">Rango de precio</p>
                <div className="flex gap-2">
                    <input
                        type="text"
                        min="0"
                        placeholder="Mín"
                        className={`w-1/2 ${error ? 'border-red-500 outline-none' : 'focus:outline-blue-600'} px-2 py-1 border rounded-lg`}
                        value={inputValueMin ? Number(inputValueMin).toLocaleString("es-PE")
                            : minPrecio.toLocaleString("es-PE")}
                        onChange={(e) => handleChange(e, 'minimo')}
                    />
                    <input
                        type="text"
                        min="0"
                        placeholder="Máx"
                        className={`w-1/2 ${error ? 'border-red-500 outline-none' : 'focus:outline-blue-600'} px-2 py-1 border rounded-lg`}
                        value={inputValueMax ? Number(inputValueMax).toLocaleString("es-PE") :
                            maxPrecio.toLocaleString("es-PE")}
                        onChange={(e) => handleChange(e, 'maximo')}
                    />
                </div>

                <div className="flex flex-row gap-2 mt-3">
                    <button
                        className="w-1/2 px-3 py-2 rounded-lg border cursor-pointer border-gray-300 hover:bg-gray-50"
                        onClick={() => {
                            const newParams = new URLSearchParams(searchParams);
                            newParams.delete("moneda");
                            newParams.delete("precioMin");
                            newParams.delete("precioMax");
                            setMoneda("Soles");
                            clear()
                            navigate(`/buscar/${tipoOperacion}?${newParams.toString()}`);
                            toggleDropdown("")
                        }}
                    >
                        Limpiar
                    </button>
                    <button
                        className="p-2 w-1/2 border-1 rounded-lg cursor-pointer border-blue-600"
                        onClick={() => handleAplicar()}
                    >
                        Aplicar
                    </button>
                </div>
            </div>
        </Dropdown>
    )
}

export default FiltroPrecio