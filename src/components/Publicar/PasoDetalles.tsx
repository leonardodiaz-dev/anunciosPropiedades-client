import { useFormContext } from "react-hook-form";

import { useEffect, useState } from "react";
import type { Propiedad } from "../../interfaces/propiedad";
import type { Caracteristica } from "../../interfaces/caracteristica";
import { getAllCaracteristicas } from "../../services/caracteristicas";
import type { ApiError } from "../../interfaces/apiError";


const PasoDetalles = () => {

  const { register, watch, setValue, formState: { errors } } = useFormContext<Propiedad>();
  const seleccionadas: Caracteristica[] = (watch("caracteristicas") || []);
  const [caracteristicas, setCaracteristicas] = useState<Caracteristica[] | null>(null)
  const [inputPrecio, setInputPrecio] = useState<string>("")

  useEffect(() => {

    const fetchCaracteristicas = async () => {
      try {
        const res = await getAllCaracteristicas()
        setCaracteristicas(res)
      } catch (error) {
        const apiError = error as ApiError;
        alert(apiError.message);
      }
    }
    fetchCaracteristicas()

  }, [])

  if (!caracteristicas) {
    return <div>...Cargando</div>
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    
    const raw = e.target.value.replace(/,/g, "");
    const num = Number(raw);

    setValue("precio", isNaN(num) ? 0 : num);

    if (!isNaN(num)) {
      setInputPrecio(num.toLocaleString("es-PE"));
    } else {
      setInputPrecio("");
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Detalles de la propiedad</h2>
      <div>
        <label className="block text-gray-700">Antigüedad</label>
        <input
          type="number"
          min={1}
          {...register("antiguedad")}
          placeholder="0"
          className={`w-full px-3 py-2 border rounded-l`}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-gray-700">Área total (m²)</label>
          <input
            type="number"
            min={1}
            {...register("area_total", {
              required: "El área total es obligatoria",
              min: { value: 1, message: "Ingresaa un valor mayor a 0" }
            })}
            placeholder="0"
            className="w-full px-3 py-2 border rounded-lg"
          />
          {errors.area_total && (
            <p className="text-red-500 text-sm">{errors.area_total.message}</p>
          )}
        </div>

        <div>
          <label className="block text-gray-700">Área construida (m²)</label>
          <input
            type="number"
            min={0}
            {...register("area_construida")}
            placeholder="0"
            className={`w-full px-3 py-2 border rounded-lg`}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-gray-700">Dormitorios (opcional)</label>
          <input
            type="number"
            min={0}
            {...register("dormitorios")}
            placeholder="0"
            className={`w-full px-3 py-2 border rounded-lg`}
            onKeyDown={(e) => e.preventDefault()}
          />
        </div>

        <div>
          <label className="block text-gray-700">Baños (opcional)</label>
          <input
            type="number"
            min={0}
            {...register("banos")}
            placeholder="0"
            className={`w-full px-3 py-2 border rounded-lg`}
          />
        </div>
      </div>
      <div className="mb-4">
        <label className="block text-gray-700 mb-1">Precio</label>
        <div className="flex">
          <select
            {...register("tipo_moneda", { required: true })}
            className="px-3 py-2 border rounded-l-lg bg-gray-100"
          >
            <option value="Soles">S/</option>
            <option value="Dolares">$</option>
          </select>

          <input
            type="text"
            {...register("precio", { required: true })}
            className="w-full px-3 py-2 border rounded-r-lg"
            placeholder="Ingrese el monto"
            value={inputPrecio}
            onChange={(e) => handleChange(e)}
          />
        </div>

        {errors.tipo_moneda && (
          <p className="text-red-500 text-sm">Seleccione una moneda</p>
        )}
        {errors.precio && (
          <p className="text-red-500 text-sm">Precio requerido</p>
        )}
      </div>

      <div>
        <label className="block text-gray-700 font-semibold">Características (opcional)</label>
        <div className="grid grid-cols-2 gap-2">
          {caracteristicas?.map((c) => (
            <label
              key={c.id_caracteristica}
              className={`flex items-center gap-2 border rounded p-2 cursor-pointer 
        ${seleccionadas.some((s) => Number(s) === c.id_caracteristica)
                  ? "bg-blue-100 border-blue-500"
                  : "border-gray-300"}`}
            >
              <input
                type="checkbox"
                value={c.id_caracteristica}
                defaultChecked={seleccionadas.some(
                  (s) => s.id_caracteristica === c.id_caracteristica
                )}
                {...register("caracteristicas", {
                })}
                className="accent-blue-600"
              />

              {c.nombre}
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PasoDetalles;
