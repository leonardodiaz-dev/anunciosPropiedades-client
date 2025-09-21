import { useEffect, useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { getAllDepartamentos } from '../../services/departamentos';
import type { Departamento } from '../../interfaces/departamento';
import type { Propiedad } from '../../interfaces/propiedad';
import type { Provincia } from '../../interfaces/provincia';
import type { Distrito } from '../../interfaces/distrito';
import { getProvinciasByDepartamento } from '../../services/provincias';
import { getDistritosByProvincia } from '../../services/distrito';

const PasoUbicacion = () => {
    const { register, formState: { errors }, watch } = useFormContext<Propiedad>();
    const [departamentos, setDepartamentos] = useState<Departamento[] | null>(null);
    const [provincias, setProvincias] = useState<Provincia[] | null>(null);
    const [distritos, setDistritos] = useState<Distrito[] | null>(null);

    const departamentoId = watch("departamentoId");
    const provinciaId = watch("provinciaId");
   
    useEffect(() => {
        const fetchDepartamentos = async () => {
            const res = await getAllDepartamentos();
            setDepartamentos(res);
        };
        fetchDepartamentos();
    }, []);

    useEffect(() => {
        if (departamentoId) {
            const fetchProvincias = async () => {
                const res = await getProvinciasByDepartamento(Number(departamentoId));
                setProvincias(res);
            };
            fetchProvincias();
        } else {
            setProvincias([]); 
            setDistritos([]);  
        }
    }, [departamentoId]);

    useEffect(() => {
        if (provinciaId) {
            const fetchDistritos = async () => {
                const res = await getDistritosByProvincia(Number(provinciaId));
                setDistritos(res);
            };
            fetchDistritos();
        } else {
            setDistritos([]); 
        }
    }, [provinciaId]);

    if (!departamentos) {
        return <div>...Cargando</div>
    }
    if (!provincias) {
        return <div>...Cargando</div>
    }
    if (!distritos) {
        return <div>...Cargando</div>
    }

    return (
        <div className="space-y-4">
            <h2 className="text-xl font-bold">Ubicación</h2>

            <div>
                <label className="block text-gray-700">Dirección</label>
                <input
                    {...register("direccion", { required: true })}
                    className="w-full px-3 py-2 border rounded-lg"
                    placeholder="Ej: Av. Los Olivos 123"
                />
                {errors.direccion && (
                    <p className="text-red-500 text-sm">Dirección requerida</p>
                )}
            </div>

            <div>
                <label className="block text-gray-700">Departamento</label>
                <select
                    {...register("departamentoId", { required: true })}
                    className="w-full px-3 py-2 border rounded-lg"
                >
                    <option value="">Seleccione un departamento</option>
                    {departamentos?.map((d) => (
                        <option key={d.id_departamento} value={d.id_departamento}>
                            {d.nombre}
                        </option>
                    ))}
                </select>
                {errors.departamentoId && (
                    <p className="text-red-500 text-sm">Seleccione un departamento</p>
                )}
            </div>

            <div>
                <label className="block text-gray-700">Provincia</label>
                <select
                    {...register("provinciaId", { required: true })}
                    className="w-full px-3 py-2 border rounded-lg"
                    disabled={!departamentoId}
                >
                    <option value="">Seleccione una provincia</option>
                    {provincias?.map((p) => (
                        <option key={p.id_provincia} value={p.id_provincia}>
                            {p.nombre}
                        </option>
                    ))}
                </select>
                {errors.provinciaId && (
                    <p className="text-red-500 text-sm">Seleccione una provincia</p>
                )}
            </div>

            <div>
                <label className="block text-gray-700">Distrito</label>
                <select
                    {...register("distritoId", { required: true })}
                    className="w-full px-3 py-2 border rounded-lg"
                    disabled={!provinciaId}
                >
                    <option value="">Seleccione un distrito</option>
                    {distritos?.map((d) => (
                        <option key={d.id_distrito} value={d.id_distrito}>
                            {d.nombre}
                        </option>
                    ))}
                </select>
                {errors.distritoId && (
                    <p className="text-red-500 text-sm">Seleccione un distrito</p>
                )}
            </div>
        </div>
    );
};

export default PasoUbicacion