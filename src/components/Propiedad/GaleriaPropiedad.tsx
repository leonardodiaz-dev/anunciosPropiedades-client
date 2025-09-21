import { useState } from "react";
import ImageGallery from "react-image-gallery";
import "react-image-gallery/styles/css/image-gallery.css";
import type { Imagen } from "../../interfaces/imagen";

type Props = {
    imagenes: Imagen[]
}

const GaleriaPropiedad = ({ imagenes }: Props) => {
   
    const items = imagenes?.map(img => ({
        original: `${import.meta.env.VITE_API_URL}${img.url}`,
        thumbnail: `${import.meta.env.VITE_API_URL}${img.url}`
    }));

    const [showGallery, setShowGallery] = useState(false);
    const [startIndex, setStartIndex] = useState(0);

    const openGallery = (index: number) => {
        setStartIndex(index);
        setShowGallery(true);
    };

    return (
        <div className="p-4">

            <div className="grid grid-cols-2 gap-2 md:grid-cols-3">
                {imagenes?.slice(0, 5).map((img, index) => (
                    <div
                        key={index}
                        className="relative cursor-pointer overflow-hidden rounded-lg"
                        onClick={() => openGallery(index)}
                    >
                        <img
                            src={`${import.meta.env.VITE_API_URL}${img.url}`}
                            alt={`Propiedad ${index}`}
                            className="h-40 w-full object-cover hover:scale-105 transition-transform"
                        />
                    </div>
                ))}
            </div>

            {showGallery && (
                <div className="fixed inset-0 z-50 bg-black bg-opacity-90 flex items-center justify-center">
                    <div className="w-full max-w-4xl">
                        <ImageGallery
                            items={items}
                            startIndex={startIndex}
                            showPlayButton={false}
                            showFullscreenButton={false}
                            onSlide={(i) => setStartIndex(i)}
                        />
                    </div>

                    <button
                        onClick={() => setShowGallery(false)}
                        className="absolute top-4 right-4 text-white text-2xl"
                    >
                        ✕
                    </button>
                </div>
            )}
        </div>
    );
};

export default GaleriaPropiedad;
