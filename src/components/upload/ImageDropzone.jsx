import { useRef, useState, useCallback } from "react";
import { Upload, X } from "lucide-react";

export default function ImageDropzone({ label, description, onImageSelect, currentImage, id }) {
  const inputRef = useRef(null);
  const [isDragOver, setIsDragOver] = useState(false);

  const handleFile = useCallback(
    (file) => {
      if (file && file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = (e) => {
          onImageSelect({ file, preview: e.target.result });
        };
        reader.readAsDataURL(file);
      }
    },
    [onImageSelect]
  );

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault();
      setIsDragOver(false);
      const file = e.dataTransfer.files[0];
      handleFile(file);
    },
    [handleFile]
  );

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragOver(false);
  }, []);

  const handleClick = () => inputRef.current?.click();

  const handleClear = (e) => {
    e.stopPropagation();
    onImageSelect(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium text-slate-300">
        {label}
      </label>
      <p className="text-[11px] text-slate-500">{description}</p>

      <div
        id={id}
        className={`dropzone relative p-3 text-center transition-all duration-200 ${
          isDragOver ? "active" : ""
        } ${currentImage ? "border-primary-500/30" : ""}`}
        onClick={handleClick}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        role="button"
        tabIndex={0}
        aria-label={`Upload ${label}`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFile(e.target.files[0])}
        />

        {currentImage ? (
          <div className="relative">
            <img
              src={currentImage.preview}
              alt={label}
              className="w-full h-28 object-cover rounded-md"
            />
            <button
              onClick={handleClear}
              className="absolute top-1 right-1 w-5 h-5 rounded-full bg-danger-500/80 hover:bg-danger-500 flex items-center justify-center transition-colors"
              aria-label="Remove image"
            >
              <X className="w-3 h-3 text-white" />
            </button>
            <p className="mt-1.5 text-[11px] text-slate-500 truncate">
              {currentImage.file.name}
            </p>
          </div>
        ) : (
          <div className="py-3 space-y-1">
            <Upload className="w-5 h-5 text-slate-500 mx-auto" />
            <p className="text-xs text-slate-400">
              Drop image or{" "}
              <span className="text-primary-400 font-medium">browse</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
