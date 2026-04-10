import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';

function DropZone({ onImageSelected }) {
  const [preview, setPreview] = useState(null);

  const onDrop = useCallback((acceptedFiles) => {
    const file = acceptedFiles[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
    onImageSelected(file);
  }, [onImageSelected]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [] },
    maxFiles: 1
  });

  return (
    <div className="dropzone-wrapper">
      <div {...getRootProps()} className={`dropzone ${isDragActive ? 'active' : ''}`}>
        <input {...getInputProps()} />
        <div className="dropzone-content">
          {isDragActive ? (
            <>
              <span className="dropzone-icon">📂</span>
              <p>Dépose l'image ici...</p>
            </>
          ) : (
            <>
              <span className="dropzone-icon">🗑️</span>
              <p>Glisse une photo de déchet ici</p>
              <span className="dropzone-sub">ou clique pour uploader</span>
            </>
          )}
        </div>
      </div>

      {preview && (
        <div className="preview-wrapper">
          <img src={preview} alt="preview" className="preview-img" />
          <span className="preview-label">Image sélectionnée</span>
        </div>
      )}
    </div>
  );
}

export default DropZone;
