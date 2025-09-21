import type { Propiedad } from '../../interfaces/propiedad'
import { ChevronLeft, ChevronRight, Eye, SquareArrowOutUpRight, SquarePen } from 'lucide-react';
import { useEffect, useState } from 'react';
import { contarVisualizaciones } from '../../services/visualizaciones';
import { useNavigate } from 'react-router-dom';

type Props = {
  propiedad: Propiedad
  checked: boolean
  onToggle: (id: number) => void
}

const PropiedadAviso = ({ propiedad, checked, onToggle }: Props) => {

  const images =
    propiedad?.imagenes?.map((img) => ({
      src: `${import.meta.env.VITE_API_URL}${img.url}`,
    })) || [];

  const navigate = useNavigate()
  const [current, setCurrent] = useState<number>(0);
  const [visualizaciones, setVisualizaciones] = useState<number>(0)

  useEffect(() => {
    if (images.length > 1) {
      const interval = setInterval(() => {
        setCurrent((prev) => (prev + 1) % images.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [images.length]);

  const countVisualizaciones = async () => {
    const res = await contarVisualizaciones(propiedad?.id_propiedad ?? -1)
    setVisualizaciones(res.count)
  }

  useEffect(() => {
    countVisualizaciones()
  }, [])

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="flex flex-col w-full">
      <div className="flex flex-row border rounded-t-lg border-gray-300 w-full h-full">
        <div className="flex items-center justify-center px-3">
          <input
            type="checkbox"
            className="w-5 h-5 accent-blue-600 cursor-pointer"
            checked={checked}
            onChange={() => {
              if (propiedad.id_propiedad) onToggle(propiedad.id_propiedad)
            }}
          />
        </div>

        <div className="relative w-2/5 h-56 bg-gray-100 flex justify-center items-center">
          {images.length > 0 ? (
            <>
              <img
                src={images[current].src}
                alt={`imagen-${current}`}
                className="w-full h-full object-cover"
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

        <div className="flex flex-col justify-center items-start gap-3 p-5 w-3/5">
          <p className="text-md text-gray-700">{propiedad?.tipoPropiedad?.nombre}</p>
          <div className="flex flex-col justify-center items-start gap-2">
            <a
              href={`/propiedad/${propiedad?.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline cursor-pointer"
            >
              {propiedad?.titulo}
            </a>
            <p className="text-md text-gray-700">{propiedad?.direccion}</p>
            <p className="text-md text-gray-700">
              {propiedad?.tipo_operacion}{" "}
              <span className="font-semibold text-black">
                {propiedad?.tipo_moneda === "Soles"
                  ? `S/ ${propiedad?.precio}`
                  : `$ ${propiedad?.precio}`}
              </span>
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-row justify-between items-center border-1 border-gray-300 p-2 rounded-b-lg w-full">
        <div className='flex flex-row justify-center items-center gap-3'>
          <p className="text-gray-700 px-3 py-1">
            Creado{" "}
            <span>
              {new Date(propiedad?.createdAt ?? "").toLocaleDateString("es-ES", {
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
              })}
            </span>
          </p>
          <p className="text-gray-700 border-l-1 border-gray-400 px-3 py-1">ID <span className='text-black'>{propiedad.id_propiedad}</span></p>
        </div>
        <div className="flex flex-row justify-center items-center gap-2 p-2">
          <p className="flex items-center text-gray-600 text-sm gap-1">
            <Eye className="w-4 h-4" />
            {visualizaciones}
          </p>
          <SquarePen className='cursor-pointer' onClick={() => navigate(`/panel/publicar?propiedadId=${propiedad.id_propiedad}`)}/>
          <a href={`/propiedad/${propiedad?.slug}`} target="_blank">
            <SquareArrowOutUpRight />
          </a>
        </div>
      </div>
    </div>
  );
}

export default PropiedadAviso