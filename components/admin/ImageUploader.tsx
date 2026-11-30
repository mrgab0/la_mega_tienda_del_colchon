"use client";

import React, { useState, useRef } from "react";
import { Upload, X, Star, Loader2, Plus, Link as LinkIcon, MoveLeft, MoveRight } from "lucide-react";

interface ImageUploaderProps {
  defaultImages?: string[];
  maxImages?: number;
}

export function ImageUploader({ defaultImages = [], maxImages = 7 }: ImageUploaderProps) {
  const [images, setImages] = useState<string[]>(defaultImages);
  const [uploading, setUploading] = useState(false);
  const [manualUrl, setManualUrl] = useState("");
  const [showManualInput, setShowManualInput] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    if (images.length + files.length > maxImages) {
      alert(`Solo puedes tener un máximo de ${maxImages} imágenes.`);
      return;
    }

    setUploading(true);
    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const response = await fetch(`/api/upload?filename=${encodeURIComponent(file.name)}`, {
          method: "POST",
          body: file,
        });

        if (!response.ok) {
          throw new Error(`Error en servidor al subir ${file.name}`);
        }

        const newBlob = await response.json();
        if (newBlob && newBlob.url) {
          setImages((prev) => [...prev, newBlob.url]);
        }
      }
    } catch (err: any) {
      console.error("Error cargando imagen en Vercel Blob:", err);
      alert("Hubo un error al subir la imagen a Vercel Blob. Por favor intenta de nuevo.");
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleRemoveImage = (indexToRemove: number) => {
    setImages((prev) => prev.filter((_, idx) => idx !== indexToRemove));
  };

  const handleMoveImage = (fromIndex: number, toIndex: number) => {
    if (toIndex < 0 || toIndex >= images.length) return;
    const updated = [...images];
    const [moved] = updated.splice(fromIndex, 1);
    updated.splice(toIndex, 0, moved);
    setImages(updated);
  };

  const handleAddManualUrl = () => {
    if (!manualUrl.trim()) return;
    if (images.length >= maxImages) {
      alert(`Se ha alcanzado el límite de ${maxImages} imágenes.`);
      return;
    }
    setImages((prev) => [...prev, manualUrl.trim()]);
    setManualUrl("");
    setShowManualInput(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <label className="block text-sm font-semibold text-gray-700">
          Galería de Imágenes ({images.length}/{maxImages})
        </label>
        <button
          type="button"
          onClick={() => setShowManualInput(!showManualInput)}
          className="text-xs text-primary hover:underline flex items-center gap-1 font-medium"
        >
          <LinkIcon className="w-3.5 h-3.5" />
          {showManualInput ? "Ocultar URL manual" : "Agregar vía enlace"}
        </button>
      </div>

      {showManualInput && (
        <div className="flex gap-2 p-3 bg-gray-50 border border-gray-200 rounded-xl">
          <input
            type="url"
            value={manualUrl}
            onChange={(e) => setManualUrl(e.target.value)}
            placeholder="https://ejemplo.com/colchon.jpg"
            className="flex-1 text-sm bg-white border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
          <button
            type="button"
            onClick={handleAddManualUrl}
            className="bg-primary text-white text-xs px-3 py-1.5 rounded-lg font-medium hover:bg-primary-hover transition-colors"
          >
            Añadir
          </button>
        </div>
      )}

      {/* Grid de imágenes cargadas */}
      {images.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {images.map((url, index) => (
            <div
              key={`${url}-${index}`}
              className="group relative aspect-square rounded-2xl overflow-hidden border border-gray-200 bg-gray-50 shadow-sm"
            >
              <img
                src={url}
                alt={`Colchón ${index + 1}`}
                className="w-full h-full object-cover"
              />

              {index === 0 && (
                <div className="absolute top-2 left-2 bg-primary/90 backdrop-blur-sm text-white px-2 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1 shadow-sm">
                  <Star className="w-3 h-3 fill-white" /> Principal
                </div>
              )}

              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-2">
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(index)}
                    className="bg-white/90 text-red-600 hover:bg-red-50 p-1.5 rounded-full shadow transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex justify-between items-center bg-black/30 backdrop-blur-sm p-1 rounded-lg">
                  <button
                    type="button"
                    disabled={index === 0}
                    onClick={() => handleMoveImage(index, index - 1)}
                    className="text-white hover:text-white/80 disabled:opacity-30 disabled:hover:text-white p-1"
                  >
                    <MoveLeft className="w-4 h-4" />
                  </button>
                  <span className="text-[11px] font-bold text-white">#{index + 1}</span>
                  <button
                    type="button"
                    disabled={index === images.length - 1}
                    onClick={() => handleMoveImage(index, index + 1)}
                    className="text-white hover:text-white/80 disabled:opacity-30 disabled:hover:text-white p-1"
                  >
                    <MoveRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Input nativo de archivo para Vercel Blob */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        multiple
        className="hidden"
      />

      {images.length < maxImages && (
        <div
          onClick={() => !uploading && fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer transition-all ${
            uploading
              ? "border-primary/50 bg-primary/5 cursor-wait"
              : "border-gray-200 hover:border-primary/50 hover:bg-gray-50/50"
          }`}
        >
          {uploading ? (
            <div className="flex flex-col items-center gap-2">
              <Loader2 className="w-8 h-8 text-primary animate-spin" />
              <p className="text-sm font-bold text-gray-600">Subiendo a Vercel Blob...</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Upload className="w-5 h-5" />
              </div>
              <div className="text-center">
                <p className="text-sm font-bold text-gray-700">Haz clic para subir imagen a Vercel Blob</p>
                <p className="text-xs text-gray-400 mt-0.5">PNG, JPG, WEBP recomendados</p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Inputs ocultos para enviar al formulario / Server Action */}
      {images.map((url, i) => (
        <input key={i} type="hidden" name="images" value={url} />
      ))}
    </div>
  );
}
