import { useRef, useState, useEffect } from 'react';
import { UploadCloud, FileText, Trash2, Loader2, CheckCircle2 } from 'lucide-react';
import { uploadService } from '@/services/upload.service';

const ACCEPT = '.jpg,.jpeg,.png,.pdf';

export default function PrescriptionUpload({ file, onChange, className = '' }) {
  const inputRef = useRef(null);
  const [error, setError] = useState(null);
  const [preview, setPreview] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploaded, setUploaded] = useState(false);

  useEffect(() => {
    if (!file || file.type === 'application/pdf') {
      setPreview(null);
      return undefined;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const handleSelect = async (e) => {
    const selected = e.target.files?.[0];
    e.target.value = '';
    if (!selected) return;

    const validationError = uploadService.validate(selected);
    if (validationError) {
      setError(validationError);
      return;
    }

    setError(null);
    setUploading(true);
    try {
      await uploadService.upload(selected);
      onChange?.(selected);
      setUploaded(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleRemove = () => {
    onChange?.(null);
    setUploaded(false);
    setError(null);
  };

  return (
    <div className={className}>
      <input ref={inputRef} type="file" accept={ACCEPT} className="hidden" onChange={handleSelect} />

      {file ? (
        <div className="flex items-center gap-3 rounded-xl border border-hairline bg-white p-3">
          {preview ? (
            <img src={preview} alt="Prescription preview" className="h-12 w-12 rounded-lg object-cover" />
          ) : (
            <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100">
              <FileText className="h-5 w-5 text-subtle" />
            </span>
          )}
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-body">{file.name}</p>
            <p className="text-xs text-subtle">{`${(file.size / 1024).toFixed(0)} KB`}</p>
          </div>
          {uploading ? (
            <Loader2 className="h-5 w-5 animate-spin text-primary-600" />
          ) : uploaded ? (
            <CheckCircle2 className="h-5 w-5 text-success-500" />
          ) : null}
          <button
            type="button"
            onClick={handleRemove}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-subtle transition hover:bg-error-50 hover:text-error-500"
            aria-label="Remove file"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-hairline bg-white px-4 py-8 text-center transition-colors hover:border-primary-600 hover:bg-primary-50/40"
        >
          {uploading ? (
            <Loader2 className="h-8 w-8 animate-spin text-primary-600" />
          ) : (
            <UploadCloud className="h-8 w-8 text-primary-600" />
          )}
          <span className="text-sm font-semibold text-body">
            {uploading ? 'Uploading…' : 'Tap to upload prescription'}
          </span>
          <span className="text-xs text-subtle">JPG, JPEG, PNG or PDF · Max 2 MB</span>
        </button>
      )}

      {error && <p className="mt-2 text-xs text-error-500">{error}</p>}
    </div>
  );
}
