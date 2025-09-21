import { useDispatch } from "react-redux";
import { Dropdown } from "./Dropdown";
import type { AppDispatch } from "../../store/store";
import { setMaxDorm, setMinDorm } from "../../store/dormitorioSlice";

type Props = {
  minDorm: number | "";
  maxDorm: number | "";
  searchParams: URLSearchParams;
  navigate: (url: string) => void;
  openDropdown: string;
  toggleDropdown: (dropdownName: string) => void;
  tipoOperacion: string;
};

export const FiltroDormitorios = ({
  minDorm,
  maxDorm,
  searchParams,
  navigate,
  tipoOperacion,
  openDropdown,
  toggleDropdown,
}: Props) => {

  const valores: number[] = [1, 2, 3, 4, 5]
  const dispatch = useDispatch<AppDispatch>()

  return (
    <Dropdown dropdownName="dormitorios"
      label={minDorm < maxDorm ? `${minDorm || 0}-${maxDorm || ""} dorm.` : minDorm > maxDorm ? `${minDorm}+` : "Dormitorios"}
      openDropdown={openDropdown} toggleDropdown={toggleDropdown}
    >
      <div className="p-4 w-70">
        <p className="text-sm font-semibold mb-2">Dormitorios</p>
        <div className="flex gap-2">
          <select className="border-1 w-full border-gray-300 p-2 rounded-lg" value={minDorm}
            onChange={(e) => dispatch(setMinDorm(Number(e.target.value)))}>
            <option className="text-sm" value="">Sin minimo</option>
            {
              valores.map(v => (
                <option key={v} value={v}>{v} {v === 1 ? 'dormitorio' : 'dormitorios'}</option>
              ))
            }
          </select>
          <select className="border-1 w-full border-gray-300 p-2 rounded-lg" value={maxDorm}
            onChange={(e) => dispatch(setMaxDorm(Number(e.target.value)))}>
            <option value="">Sin maximo</option>
            {
              valores.map(v => (
                <option key={v} value={v}>{v} {v === 1 ? 'dormitorio' : 'dormitorios'}</option>
              ))
            }
          </select>
        </div>
        <div className="flex flex-row gap-2 mt-3">
          <button
            className="w-1/2 px-3 py-2 rounded-lg border cursor-pointer border-gray-300 hover:bg-gray-50"
            onClick={() => {
              const newParams = new URLSearchParams(searchParams);
              newParams.delete("minDorm");
              newParams.delete("maxDorm");
              dispatch(setMinDorm(""))
              dispatch(setMaxDorm(""))
              navigate(`/buscar/${tipoOperacion}?${newParams.toString()}`);
              toggleDropdown("")
            }}
          >
            Limpiar
          </button>
          <button
            className="p-2 w-1/2 border rounded-lg cursor-pointer border-blue-600"
            onClick={() => {
              const newParams = new URLSearchParams(searchParams);

              if (minDorm) {
                newParams.set("minDorm", String(minDorm));
              } else {
                newParams.delete("minDorm");
              }

              if (maxDorm > minDorm) {
                newParams.set("maxDorm", String(maxDorm));
              } else {
                newParams.delete("maxDorm");
              }

              navigate(`/buscar/${tipoOperacion}?${newParams.toString()}`);
              toggleDropdown("")
            }}
          >
            Aplicar
          </button>

        </div>
      </div>
    </Dropdown>
  );
};
