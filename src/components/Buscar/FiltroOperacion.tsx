import { Dropdown } from "./Dropdown";

type Props = {
  tipoOperacion: string;
  openDropdown: string;
  toggleDropdown: (dropdownName: string) => void
  navigate: (url: string) => void;
  searchParams: URLSearchParams;
};

export const FiltroOperacion = ({
  tipoOperacion,
  openDropdown,
  toggleDropdown,
  navigate,
  searchParams,
}: Props) => {

  return (
    <Dropdown dropdownName="tipo_operacion" label={tipoOperacion.charAt(0).toUpperCase() + tipoOperacion.slice(1)}
      openDropdown={openDropdown} toggleDropdown={toggleDropdown}>
      <div className="w-48">
        <p className="text-sm font-semibold p-3">Tipo operación</p>
        <ul className="py-2 text-sm text-gray-700">
          {["venta", "alquiler"].map((op) => (
            <li key={op} className="flex flex-row gap-2 p-3">
              <input
                type="radio"
                className="w-4"
                id={op}
                name="tipo_operacion"
                checked={tipoOperacion === op}
                onChange={() => {
                  const newParams = new URLSearchParams(searchParams);
                  navigate(`/buscar/${op}?${newParams.toString()}`);
                  toggleDropdown("")
                }}
              />
              <label htmlFor={op}>{op.charAt(0).toUpperCase() + op.slice(1)}</label>
            </li>
          ))}
        </ul>
      </div>
    </Dropdown>
  );
};
