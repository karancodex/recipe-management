import { useRef, type ChangeEvent } from 'react';
import { ImagePlus, RefreshCw, Trash2 } from 'lucide-react';
import { ALLOWED_IMAGE_TYPES, MAX_IMAGE_SIZE_BYTES } from '../utils/constants';

interface ImageUploaderProps {
  previewUrl: string;
  error: string;
  onFileSelect: (file: File | null, errorMessage: string) => void;
  onRemove: () => void;
  isEditMode?: boolean;
}

function ImageUploader({
  previewUrl,
  error,
  onFileSelect,
  onRemove,
  isEditMode = false,
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_IMAGE_TYPES.includes(file.type as (typeof ALLOWED_IMAGE_TYPES)[number])) {
      onFileSelect(null, 'Please select a JPG, JPEG, PNG, or WEBP image.');
      event.target.value = '';
      return;
    }

    if (file.size > MAX_IMAGE_SIZE_BYTES) {
      onFileSelect(null, 'Image size must be 5MB or less.');
      event.target.value = '';
      return;
    }

    onFileSelect(file, '');
    event.target.value = '';
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-stone-800">
        Recipe Photo {!isEditMode && <span className="text-red-600">*</span>}
      </label>

      <input
        ref={inputRef}
        type="file"
        accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
        onChange={handleFileChange}
        className="hidden"
      />

      {previewUrl ? (
        <div className="relative rounded-2xl overflow-hidden border border-stone-200 bg-stone-100">
          <img
            src={previewUrl}
            alt="Recipe preview"
            className="w-full h-64 sm:h-72 object-cover"
          />
          <div className="absolute bottom-3 right-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/95 hover:bg-white text-stone-800 text-xs font-semibold shadow-sm transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Replace Image</span>
            </button>
            <button
              type="button"
              onClick={onRemove}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-600/95 hover:bg-red-700 text-white text-xs font-semibold shadow-sm transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Remove</span>
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className={`w-full border-2 border-dashed rounded-2xl p-8 sm:p-10 flex flex-col items-center justify-center gap-2.5 text-center transition-colors cursor-pointer ${
            error
              ? 'border-red-300 bg-red-50/40 hover:bg-red-50/70'
              : 'border-stone-300 bg-stone-50/60 hover:bg-stone-100/70 hover:border-stone-400'
          }`}
        >
          <div className="w-11 h-11 rounded-full bg-white border border-stone-200 flex items-center justify-center text-orange-700 shadow-2xs">
            <ImagePlus className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-semibold text-stone-800">
              Click to upload a recipe photo
            </p>
            <p className="text-xs text-stone-500 mt-1">
              JPG, JPEG, PNG, or WEBP up to 5MB
            </p>
          </div>
        </button>
      )}

      {error && <p className="text-xs text-red-600 font-medium">{error}</p>}
    </div>
  );
}

export default ImageUploader;

