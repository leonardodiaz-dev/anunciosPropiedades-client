import React from "react";
import { Dropdown } from "./Dropdown";
import type { TipoPropiedad } from "../../interfaces/tipoPropiedad";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../store/store";
import { clearTipos, toggleTipo } from "../../store/tipoPropiedadSlice";

type Props = {
  tiposPropiedades: TipoPropiedad[];
  selectedTipos: string[];
  openDropdown: string;
  toggleDropdown: (dropdownName: string) => void;
  searchParams: URLSearchParams;
  navigate: (url: string) => void;
  tipoOperacion: string;
};

export const FiltroTipoPropiedad: React.FC<Props> = ({
  tiposPropiedades,
  selectedTipos,
  openDropdown,
  toggleDropdown,
  searchParams,
  navigate,
  tipoOperacion,
}) => {
  const dispatch = useDispatch<AppDispatch>()

  const handleCheckboxChange = (nombre: string) => {
    dispatch(toggleTipo(nombre))
  };

  const aplicarFiltro = () => {
    const params = new URLSearchParams(searchParams);
    if (selectedTipos.length > 0) {
      params.set("tipos", selectedTipos.join(","));
    } else {
      params.delete("tipos");
    }
    navigate(`/buscar/${tipoOperacion}?${params.toString()}`);
    toggleDropdown("")
  };

  const limpiar = () => {
    const params = new URLSearchParams(searchParams);
    params.delete("tipos");
    dispatch(clearTipos())
    navigate(`/buscar/${tipoOperacion}?${params.toString()}`);
    toggleDropdown("")
  };

  const label =
    selectedTipos.length === 1
      ? selectedTipos[0]
      : selectedTipos.length > 1
        ? `Inmuebles (${selectedTipos.length})`
        : "Inmuebles";

  return (
    <Dropdown label={label} dropdownName="tipo_propiedad" openDropdown={openDropdown} toggleDropdown={toggleDropdown} >
      <div className="w-56">
        <p className="text-sm font-semibold p-3">Tipo propiedad</p>
        <ul className="py-2 text-sm text-gray-700 max-h-64 overflow-auto">
          {tiposPropiedades.map((t) => {
            const id = `tipo-${t.nombre}`;
            const checked = selectedTipos.includes(t.nombre);
            return (
              <li key={t.id_tipoPropiedad} className="flex items-center gap-2 px-3 py-2">
                <input
                  id={id}
                  type="checkbox"
                  className="w-4 h-4 accent-blue-600"
                  checked={checked}
                  onChange={() => handleCheckboxChange(t.nombre)}
                />
                <label htmlFor={id} className="cursor-pointer select-none">
                  {t.nombre}
                </label>
              </li>
            );
          })}
        </ul>

        <div className="flex gap-2 p-2">
          <button
            className="w-1/2 px-3 py-2 rounded-lg border cursor-pointer border-gray-300 hover:bg-gray-50"
            onClick={limpiar}
          >
            Limpiar
          </button>
          <button
            className="w-1/2 px-3 py-2 rounded-lg border cursor-pointer border-blue-600 text-blue-600 hover:bg-blue-50"
            onClick={aplicarFiltro}
          >
            Aplicar
          </button>
        </div>
      </div>
    </Dropdown>
  );
};

export default FiltroTipoPropiedad;
