import "react-image-gallery/styles/css/image-gallery.css";
import type { Propiedad } from "../../interfaces/propiedad";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";
import { toggleFavorito } from "../../services/favoritos";
import { useAuth } from "../../context/AuthContext";
import type { Favorito } from "../../interfaces/favorito";
import { useLocation, useNavigate } from "react-router-dom";

interface Props {
    propiedad: Propiedad;
    favoritos: Favorito[]
}

const PropiedadCard = ({ propiedad, favoritos }: Props) => {

    const [activo, setActivo] = useState<boolean>(false);
    const { user } = useAuth()
    const navigate = useNavigate()
    const location = useLocation()

    const images =
        propiedad?.imagenes?.map((img) => ({
            src: `${import.meta.env.VITE_API_URL}${img.url}`,
        })) || [];

    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const arrayPropiedadId = favoritos.map(f => f.propiedadId);
        setActivo(arrayPropiedadId.includes(propiedad?.id_propiedad ?? 0));
    }, [favoritos, propiedad?.id_propiedad]);

    useEffect(() => {
        if (images.length > 1) {
            const interval = setInterval(() => {
                setCurrent((prev) => (prev + 1) % images.length);
            }, 5000);
            return () => clearInterval(interval);
        }
    }, [images.length]);


    const prevSlide = () => {
        setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    };

    const nextSlide = () => {
        setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    };

    const onToggleFavorito = async () => {
        if (propiedad.id_propiedad && user?.id_usuario) {
            await toggleFavorito(propiedad?.id_propiedad, user?.id_usuario)
        } else {
            localStorage.setItem("pendingAction", JSON.stringify({
                type: "favorito",
                propiedadId: propiedad.id_propiedad
            }));

            navigate("/login", { state: { from: location } });
        }
    }

    return (
        <div className="flex flex-row w-full h-56 border border-gray-400 rounded-lg shadow-md overflow-hidden">
            <div className="relative w-2/5 h-56 bg-gray-100 flex justify-center items-center">
                {images.length > 0 ? (
                    <>
                        <img
                            src={images[current].src}
                            alt={`imagen-${current}`}
                            className="w-full h-full object-cover rounded-tl-lg"
                        />

                        <button
                            onClick={prevSlide}
                            className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/40 text-white p-2 rounded-full hover:bg-black/70"
                        >
                            <ChevronLeft />
                        </button>
                        <button
                            onClick={nextSlide}
                            className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/40 text-white p-2 rounded-full hover:bg-black/70"
                        >
                            <ChevronRight />
                        </button>

                        <div className="absolute bottom-2 flex gap-2 w-full justify-center">
                            {images.map((_, idx) => (
                                <div
                                    key={idx}
                                    onClick={() => setCurrent(idx)}
                                    className={`w-2 h-2 rounded-full cursor-pointer ${idx === current ? "bg-white" : "bg-gray-400"
                                        }`}
                                ></div>
                            ))}
                        </div>
                    </>
                ) : (
                    <span className="text-gray-500">Sin imágenes</span>
                )}
            </div>

            <a
                href={`/propiedad/${propiedad?.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col justify-between w-3/5 p-4 gap-3"
            >
                <div className="flex flex-row justify-between items-center w-full">
                    <p className="text-lg font-medium">
                        {propiedad?.titulo}
                    </p>
                    <button className="p-3 border-1 rounded-lg border-gray-600 cursor-pointer"
                        onClick={(e) => {
                            onToggleFavorito()
                            setActivo(!activo)
                            e.preventDefault();
                            e.stopPropagation();
                        }}>
                        <Heart
                            size={20}
                            className={activo ? "text-blue-600" : "text-gray-500"}
                            fill={activo ? "currentColor" : "none"}
                        />
                    </button>
                </div>
                <div className="flex flex-col gap-2">
                    <h4 className="text-lg font-bold">
                        {propiedad?.tipo_moneda === "Soles" ? "S/" : "$"} {propiedad?.precio.toLocaleString("es-PE")}
                    </h4>
                    <p className="text-md font-semibold">
                        {propiedad?.direccion.toUpperCase()}
                    </p>
                    <p className="text-sm text-gray-600 capitalize">
                        {propiedad?.distrito?.nombre}, {propiedad?.distrito?.provincia.nombre}
                    </p>
                </div>

                <div className="flex flex-wrap gap-4 text-sm text-gray-700">
                    {propiedad?.area_total && <p>{propiedad?.area_total} m² tot.</p>}
                    {propiedad?.dormitorios && <p>{propiedad?.dormitorios} hab.</p>}
                    {propiedad?.banos && <p>{propiedad?.banos} baños</p>}
                </div>
            </a>

        </div>
    );
};

export default PropiedadCard;
