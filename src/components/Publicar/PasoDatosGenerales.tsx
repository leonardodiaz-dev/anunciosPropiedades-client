import { useFormContext } from 'react-hook-form';
import type { TipoPropiedad } from '../../interfaces/tipoPropiedad';

type Props = {
  tiposPropiedades: TipoPropiedad[]
}

const PasoDatosGenerales = ({ tiposPropiedades }:Props) => {

    const { register, formState: { errors } } = useFormContext();

    return (
        <div className="space-y-4">
            <h2 className="text-xl font-bold">Datos Generales</h2>

            <div>
                <label className="block text-gray-700">Tipo de operación</label>
                <select
                    {...register("tipo_operacion", { required: true })}
                    className="w-full px-3 py-2 border rounded-lg"
                >
                    <option value="">Seleccione una operación</option>
                    <option value="Venta">Venta</option>
                    <option value="Alquiler">Alquiler</option>
                </select>
                {errors.tipo_operacion && <p className="text-red-500 text-sm">Seleccione un tipo de operación</p>}
            </div>
            <div>
                <label className="block text-gray-700">Tipo de propiedad</label>

                <select
                    {...register("tipoPropiedadId", { required: true })}
                    className="w-full px-3 py-2 border rounded-lg"
                >
                    <option value="">Seleccione un tipo de propiedad</option>
                    {tiposPropiedades.map((t) => {
                        return (
                            <option key={t.id_tipoPropiedad} value={t.id_tipoPropiedad}>
                                {t.nombre}
                            </option>
                        );
                    })}
                </select>
                {errors.tipoPropiedadId && <p className="text-red-500 text-sm">Seleccione un tipo</p>}
            </div>

            <div>
                <label className="block text-gray-700">Título</label>
                <input
                    {...register("titulo", { required: true })}
                    className="w-full px-3 py-2 border rounded-lg"
                    placeholder="Ejemplo: Casa moderna con jardín"
                />
                {errors.titulo && <p className="text-red-500 text-sm">Título requerido</p>}
            </div>

            <div>
                <label className="block text-gray-700">Descripción</label>
                <textarea
                    {...register("descripcion", { required: true })}
                    rows={5}
                    className="w-full px-3 py-2 border rounded-lg"
                    placeholder="Describe la propiedad..."
                />
                {errors.descripcion && <p className="text-red-500 text-sm">Descripción requerida</p>}
            </div>
        </div>
    )
}

export default PasoDatosGenerales