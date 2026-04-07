import { useCallback, useRef, useState } from 'react';

export function VideoUploader({ label, onVideoSelect, videoFile }) {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(null);

  const handleFile = useCallback(
    (file) => {
      if (!file || !file.type.startsWith('video/')) return;
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      onVideoSelect(file, url);
    },
    [onVideoSelect, previewUrl]
  );

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      handleFile(file);
    },
    [handleFile]
  );

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleChange = useCallback(
    (e) => {
      const file = e.target.files[0];
      handleFile(file);
    },
    [handleFile]
  );

  return (
    <div className="flex flex-col items-center gap-3 flex-1">
      <span className="text-sm font-semibold text-text-secondary uppercase tracking-wider">
        {label}
      </span>
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => inputRef.current?.click()}
        className={`w-full aspect-video rounded-xl border-2 border-dashed cursor-pointer transition-all duration-200 flex items-center justify-center overflow-hidden ${
          isDragging
            ? 'border-primary bg-primary/10 scale-[1.02]'
            : videoFile
              ? 'border-primary/30 bg-surface'
              : 'border-border hover:border-text-muted bg-surface-light'
        }`}
      >
        {previewUrl ? (
          <video
            src={previewUrl}
            className="w-full h-full object-contain"
            muted
            playsInline
          />
        ) : (
          <div className="flex flex-col items-center gap-3 p-6 text-center">
            <svg
              className="w-12 h-12 text-text-muted"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
              />
            </svg>
            <div>
              <p className="text-text-secondary text-sm">
                Drag & drop or click to upload
              </p>
              <p className="text-text-muted text-xs mt-1">MP4, MOV, WebM</p>
            </div>
          </div>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="video/*"
        onChange={handleChange}
        className="hidden"
      />
    </div>
  );
}
