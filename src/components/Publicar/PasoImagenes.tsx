import React, { useEffect, useRef, useState } from "react";
import { useFormContext } from "react-hook-form";
import type { FormPropiedad } from "../../interfaces/propiedad";

type ImagenExistente = { id_imagen: number; url: string; propiedadId: number };

const PasoImagenes: React.FC = () => {
  const { setValue, watch, formState: { errors } } = useFormContext<FormPropiedad>();

  const imagenesExistentes: ImagenExistente[] = watch("imagenes") ?? [];

  const [preview, setPreview] = useState<{ file: File; url: string }[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!watch("imagenesEliminar")) {
      setValue("imagenesEliminar", []);
    }
  }, []);

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const filesArray = Array.from(files).map((file) => ({
      file,
      url: URL.createObjectURL(file),
    }));
    const updated = [...preview, ...filesArray];
    setPreview(updated);
    setValue("imagenesFile", updated.map((p) => p.file), { shouldValidate: true });
  };

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFiles(e.target.files);
    e.currentTarget.value = "";
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const openFileDialog = () => inputRef.current?.click();

  const removeNewImage = (idx: number) => {
    const removed = preview[idx];
    if (removed) URL.revokeObjectURL(removed.url);
    const updated = preview.filter((_, i) => i !== idx);
    setPreview(updated);
    setValue("imagenesFile", updated.map((p) => p.file), { shouldValidate: true });
  };

  const removeExistente = (id: number) => {
    const nuevas = imagenesExistentes.filter((img) => img.id_imagen !== id);
    setValue("imagenes", nuevas, { shouldValidate: true });
    const prevEliminar = watch("imagenesEliminar") ?? [];
    setValue("imagenesEliminar", [...prevEliminar, id], { shouldValidate: true });
  };

  useEffect(() => {
    return () => {
      preview.forEach((p) => URL.revokeObjectURL(p.url));
    };
  }, [preview]);

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Imágenes</h2>

      <div
        onDrop={onDrop}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        className={`flex flex-col items-center justify-center border-2 border-dashed rounded-lg p-6 cursor-pointer transition
          ${isDragging ? "border-blue-400 bg-blue-50" : "border-gray-300 bg-white"}`}
        role="button"
        aria-label="Zona para subir imágenes. Arrastra o haz clic."
        onClick={openFileDialog}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          accept="image/*"
          className="hidden"
          onChange={onInputChange}
        />
        <div className="text-center">
          <p className="text-sm text-gray-600">Arrastra tus imágenes aquí o haz clic para seleccionar</p>
          <p className="text-xs text-gray-400 mt-1">Formatos: JPG, PNG. Tamaño recomendado: 1024x768</p>
        </div>
      </div>

      {errors.imagenes && (
        <p className="text-sm text-red-500">{(errors.imagenes as any).message}</p>
      )}

      {imagenesExistentes.length > 0 && (
        <>
          <h3 className="text-sm font-medium text-gray-700">Imágenes existentes</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {imagenesExistentes.map((img) => (
              <div key={img.id_imagen} className="relative group w-full h-32 rounded-lg overflow-hidden shadow-md border bg-gray-100">
                <img
                  src={`${import.meta.env.VITE_API_URL}${img.url}`}
                  alt={`existente-${img.id_imagen}`}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => removeExistente(img.id_imagen)}
                  className="absolute top-2 right-2 bg-red-600 text-white text-xs px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition"
                  aria-label={`Eliminar imagen ${img.id_imagen}`}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </>
      )}

      {preview.length > 0 && (
        <>
          <h3 className="text-sm font-medium text-gray-700">Previews (nuevas)</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {preview.map((p, idx) => (
              <div key={p.url} className="relative group w-full h-32 rounded-lg overflow-hidden shadow-md border bg-gray-100">
                <img src={p.url} alt={`preview-${idx}`} className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => removeNewImage(idx)}
                  className="absolute top-2 right-2 bg-red-600 text-white text-xs px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition"
                  aria-label={`Eliminar preview ${idx}`}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default PasoImagenes;
