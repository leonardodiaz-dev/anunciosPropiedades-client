import { FormProvider, useForm } from 'react-hook-form'
import type { FormPropiedad, Propiedad } from '../../interfaces/propiedad'
import { useContext, useEffect, useState } from 'react'
import type { TipoPropiedad } from '../../interfaces/tipoPropiedad'
import { getAllTipoPropiedad } from '../../services/tipoPropiedad'
import PasoDatosGenerales from './PasoDatosGenerales'
import PasoUbicacion from './PasoUbicacion'
import PasoImagenes from './PasoImagenes'
import { AuthContext } from '../../context/AuthContext'
import { createPropiedad, getPropiedadById, updatePropiedad } from '../../services/propiedad'
import { asignarCaracteristicas } from '../../services/caracteristicas'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useToast } from '../../context/ToastProvider'
import PasoDetalles from './PasoDetalles'
import type { ApiError } from '../../interfaces/apiError'

const steps = ["Datos básicos", "Detalles", "Ubicación", "Multimedia"];

const FormRegisterPropiedad = () => {

    const [searchParams] = useSearchParams();
    const propiedadId = searchParams.get("propiedadId");
    const navigate = useNavigate()
    const { showToast } = useToast()
    const [loading, setLoading] = useState<boolean>(false)
    const methods = useForm<FormPropiedad>({
        defaultValues: {
            titulo: "",
            descripcion: "",
            precio: 0,
            direccion: "",
            area_total: undefined,
            area_construida: undefined,
            antiguedad: undefined,
            dormitorios: undefined,
            banos: undefined,
            tipo_operacion: "",
            tipo_moneda: "Soles",
            tipoPropiedadId: undefined,
            departamentoId: undefined,
            provinciaId: undefined,
            distritoId: undefined,
            caracteristicas: [],
        },
    });
    const { reset, trigger, setValue } = methods;
    const stepStore = localStorage.getItem("step")
    const stepValue = stepStore ? Number(stepStore) : null
    const [step, setStep] = useState<number>(stepValue || 1);
    const [tiposPropiedades, setTiposPropiedades] = useState<TipoPropiedad[]>([])
    const { user } = useContext(AuthContext)

    const fetchPropiedades = async () => {
        const res = await getAllTipoPropiedad()
        setTiposPropiedades(res)
    }

    const fetchPropiedadById = async () => {
        if (propiedadId) {
            const propiedad = await getPropiedadById(Number(propiedadId));

            reset({
                ...propiedad,
                caracteristicas: propiedad.caracteristicas.map(c => ({
                    id_caracteristica: c.id_caracteristica,
                    nombre: c.nombre
                }))
            });
            setValue("departamentoId", propiedad.departamentoId);
            setValue("provinciaId", propiedad.provinciaId);
            setValue("distritoId", propiedad.distritoId);
        }
    };

    useEffect(() => {
        fetchPropiedades();
    }, []);

    useEffect(() => {
        if (propiedadId) {
            fetchPropiedadById();
        }
    }, [propiedadId, reset, setValue]);

    useEffect(() => {
        const savedStep1 = JSON.parse(localStorage.getItem("step1") || "{}");
        const savedStep2 = JSON.parse(localStorage.getItem("step2") || "{}");
        const savedStep3 = JSON.parse(localStorage.getItem("step3") || "{}");

        methods.reset({
            ...savedStep1,
            ...savedStep2,
            ...savedStep3,
        });
    }, [methods]);

    const onSubmit = async (data: FormPropiedad) => {

        try {
            setLoading(true)
            const formData = new FormData();

            formData.append("titulo", data.titulo);
            formData.append("descripcion", data.descripcion);
            formData.append("precio", data.precio.toString());
            formData.append("direccion", data.direccion);
            formData.append("area_total", data.area_total.toString());
            formData.append("tipo_operacion", data.tipo_operacion);
            formData.append("tipo_moneda", data.tipo_moneda);
            formData.append("tipoPropiedadId", data.tipoPropiedadId.toString());
            formData.append("distritoId", data.distritoId.toString());
            if (data.area_construida) formData.append("area_construida", data.area_construida.toString());
            if (data.antiguedad) formData.append("antiguedad", data.antiguedad.toString());
            if (data.dormitorios) formData.append("dormitorios", data.dormitorios.toString());
            if (data.banos) formData.append("banos", data.banos.toString());
            if (user?.id_usuario) formData.append("usuarioId", user.id_usuario.toString());

            if (data.imagenesFile) {
                data.imagenesFile.forEach((file) => {
                    formData.append("imagenes", file);
                });
            }

            let res: Propiedad | null = null

            if (propiedadId) {
                formData.append("imagenesEliminar", JSON.stringify(data.imagenesEliminar))
                res = await updatePropiedad(formData, Number(propiedadId))
                showToast('Se edito con exito el aviso', {
                    type: "success",
                });
            } else {
                res = await createPropiedad(formData);
                showToast('Se publico con exito el aviso', {
                    type: "success",
                });
            }

            if (res && res.id_propiedad) {
                await asignarCaracteristicas(data.caracteristicas, res.id_propiedad);

                reset();
                navigate(`/propiedad/${res.slug}`);
                setStep(1);
            }
        } catch (error) {
            const apiError = error as ApiError;
            showToast(apiError.message, {
                type: "error"
            })
        } finally {
            localStorage.removeItem("step1");
            localStorage.removeItem("step2");
            localStorage.removeItem("step3");
            localStorage.removeItem("step");
            setLoading(false)
        }
    };

    const nextStep = async () => {

        let valid = false;
        if (step === 1) {
            valid = await trigger(["titulo", "descripcion", "precio", "tipo_operacion", "tipoPropiedadId"]);
            if (valid) {
                localStorage.setItem("step", "2")
                const values = methods.getValues();
                localStorage.setItem("step1", JSON.stringify({
                    titulo: values.titulo,
                    descripcion: values.descripcion,
                    precio: values.precio,
                    tipo_operacion: values.tipo_operacion,
                    tipoPropiedadId: values.tipoPropiedadId
                }));
            }
        } else if (step === 2) {
            valid = await trigger(["area_total", "precio", "tipo_moneda"]);
            if (valid) {
                localStorage.setItem("step", "3")
                const values = methods.getValues();
                localStorage.setItem("step2", JSON.stringify({
                    area_total: values.area_total,
                    precio: values.precio,
                    tipo_moneda: values.tipo_moneda,
                    antiguedad: values.antiguedad,
                    banos: values.banos,
                    dormitorios: values.dormitorios,
                    area_construida: values.area_construida,
                    caracteristicas: values.caracteristicas
                }));
            }
        } else if (step === 3) {
            valid = await trigger(["distritoId", "direccion"]);
            if (valid) {
                localStorage.setItem("step", "4")
                const values = methods.getValues();
                localStorage.setItem("step3", JSON.stringify({
                    distritoId: values.distritoId,
                    direccion: values.direccion,
                    departamentoId: values.departamentoId,
                    provinciaId: values.provinciaId
                }));
            }
        }

        if (valid) setStep(step + 1);
    };

    return (
        <FormProvider {...methods}>
            <form
                onSubmit={methods.handleSubmit(onSubmit)}
                className="max-w-3xl mx-auto p-6"
            >
                <div className="flex items-center justify-between mb-8">
                    {steps.map((label, index) => {
                        const stepIndex = index + 1;
                        return (
                            <div key={index} className="flex-1 flex flex-col items-center">
                                <div
                                    className={`w-10 h-10 flex items-center justify-center rounded-full font-bold 
                ${step >= stepIndex ? "bg-blue-600 text-white" : "bg-gray-300 text-gray-600"}`}
                                >
                                    {stepIndex}
                                </div>
                                <span
                                    className={`mt-2 w-full text-sm ${step >= stepIndex ? "text-blue-600 font-semibold" : "text-gray-500"
                                        }`}
                                >
                                    {label}
                                </span>
                                {index <= steps.length - 1 && (
                                    <div className={`h-1 w-full ${step >= stepIndex ? "bg-blue-600" : "bg-gray-300"}`} />
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* Paso 1 */}
                {step === 1 && (
                    <PasoDatosGenerales tiposPropiedades={tiposPropiedades} />
                )}

                {/* Paso 2 */}
                {step === 2 && (
                    <PasoDetalles />
                )}

                {/* Paso 3 */}
                {step === 3 && (
                    <PasoUbicacion />
                )}

                {/* Paso 4 */}
                {step === 4 && (
                    <PasoImagenes />
                )}

                <div className="flex justify-between mt-6">
                    {step > 1 && (
                        <button className='text-md text-white bg-gray-700 rounded-lg px-3 py-2 font-semibold cursor-pointer' type="button" onClick={() => {
                            setStep(step - 1)
                            localStorage.setItem("step", JSON.stringify(step - 1))
                        }}>Atrás</button>
                    )}
                    {(step < 4) && (
                        <button className='text-md text-white bg-blue-600 rounded-lg px-3 py-2 font-semibold cursor-pointer' type="button" onClick={nextStep}>Siguiente</button>
                    )}
                    {step === 4 && (
                        <button className={`text-md text-white ${loading ? 'bg-gray-500' : 'bg-blue-600'} rounded-lg px-3 py-2 font-semibold cursor-pointer`} type="submit"
                            disabled={loading}>
                            {loading && propiedadId ? 'Editando propiedad...' :
                                loading && !propiedadId ? 'Publicando propiedad...' :
                                    propiedadId ? 'Editar' : 'Publicar'}
                        </button>
                    )}
                </div>
            </form>
        </FormProvider>
    )
}

export default FormRegisterPropiedad