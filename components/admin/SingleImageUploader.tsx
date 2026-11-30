"use client";

import React, { useState, useRef } from "react";
import { Upload, X, Loader2, Link as LinkIcon } from "lucide-react";

interface SingleImageUploaderProps {
  name?: string;
  label: string;
  defaultValue?: string;
  currentImage?: string;
  recommendation?: string;
  required?: boolean;
  onImageUploaded?: (url: string) => void;
}

export function SingleImageUploader({
  name = "image",
  label,
  defaultValue = "",
  currentImage,
  recommendation,
  required = false,
  onImageUploaded,
}: SingleImageUploaderProps) {
  const [imageUrl, setImageUrl] = useState<string>(currentImage || defaultValue);
  const [uploading, setUploading] = useState(false);
  const [manualUrl, setManualUrl] = useState("");
  const [showManualInput, setShowManualInput] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const prevPropRef = useRef(currentImage || defaultValue);

  React.useEffect(() => {
    const propVal = currentImage || defaultValue || "";
    if (propVal !== prevPropRef.current) {
      setImageUrl(propVal);
      prevPropRef.current = propVal;
    }
  }, [currentImage, defaultValue]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const response = await fetch(`/api/upload?filename=${encodeURIComponent(file.name)}`, {
        method: "POST",
        body: file,
      });

      if (!response.ok) {
        throw new Error(`Error en servidor al subir ${file.name}`);
      }

      const newBlob = await response.json();
      if (newBlob && newBlob.url) {
        setImageUrl(newBlob.url);
        if (onImageUploaded) {
          onImageUploaded(newBlob.url);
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

  const handleRemoveImage = () => {
    setImageUrl("");
    if (onImageUploaded) {
      onImageUploaded("");
    }
  };

  const handleApplyManualUrl = () => {
    if (!manualUrl.trim()) return;
    const finalUrl = manualUrl.trim();
    setImageUrl(finalUrl);
    if (onImageUploaded) {
      onImageUploaded(finalUrl);
    }
    setManualUrl("");
    setShowManualInput(false);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <label className="block text-sm font-semibold text-gray-700">
            {label} {required && <span className="text-red-500">*</span>}
          </label>
          {recommendation && (
            <p className="text-xs text-gray-500">{recommendation}</p>
          )}
        </div>

        <button
          type="button"
          onClick={() => setShowManualInput(!showManualInput)}
          className="text-xs text-primary hover:underline flex items-center gap-1 font-medium"
        >
          <LinkIcon className="w-3.5 h-3.5" />
          {showManualInput ? "Ocultar URL manual" : "Ingresar URL"}
        </button>
      </div>

      {showManualInput && (
        <div className="flex gap-2 p-3 bg-gray-50 border border-gray-200 rounded-xl">
          <input
            type="url"
            value={manualUrl}
            onChange={(e) => setManualUrl(e.target.value)}
            placeholder="https://ejemplo.com/imagen.jpg"
            className="flex-1 text-sm bg-white border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
          <button
            type="button"
            onClick={handleApplyManualUrl}
            className="bg-primary text-white text-xs px-3 py-1.5 rounded-lg font-medium hover:bg-primary-hover transition-colors"
          >
            Aplicar
          </button>
        </div>
      )}

      {/* Vista previa o contenedor de subida */}
      {imageUrl ? (
        <div className="relative group rounded-xl overflow-hidden border border-gray-200 aspect-video max-w-sm bg-gray-50 shadow-sm flex items-center justify-center">
          <img
            src={imageUrl}
            alt={label}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-2">
            <button
              type="button"
              onClick={handleRemoveImage}
              className="bg-white/90 text-red-600 hover:bg-red-50 p-2 rounded-full shadow transition-colors"
              title="Eliminar imagen"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      ) : (
        <div>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            className="hidden"
          />

          <div
            onClick={() => !uploading && fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-xl p-5 flex flex-col items-center justify-center cursor-pointer transition-all max-w-sm ${
              uploading
                ? "border-primary/50 bg-primary/5 cursor-wait"
                : "border-gray-200 hover:border-primary/50 hover:bg-gray-50/50"
            }`}
          >
            {uploading ? (
              <div className="flex flex-col items-center gap-2">
                <Loader2 className="w-6 h-6 text-primary animate-spin" />
                <p className="text-xs font-bold text-gray-600">Subiendo a Vercel Blob...</p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-1.5 text-center">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-1">
                  <Upload className="w-4 h-4" />
                </div>
                <p className="text-xs font-bold text-gray-700">Subir {label} a Vercel Blob</p>
                <p className="text-[11px] text-gray-400">Haz clic para buscar archivo local</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Input oculto para que el form de React / Server Action lo recoja */}
      <input type="hidden" name={name} value={imageUrl} required={required && !imageUrl} />
    </div>
  );
}
