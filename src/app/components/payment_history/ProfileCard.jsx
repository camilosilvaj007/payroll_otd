import React, { useRef, useState } from 'react';

export default function ProfileCard({ 
  photoUrl: initialPhotoUrl, 
  userName = 'Valerie Luna', 
  onPhotoChange,
  width = '227px',
  totalHeight = '395px',
  blueHeight = '150px',
  whiteHeight = '245px',
  photoSize = 130,  // 👈 Cambiado: debe ser número, no objeto
}) {
  const [photoUrl, setPhotoUrl] = useState(initialPhotoUrl);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef(null);

  // Función para manejar la selección de archivo
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // Validaciones de imagen
    const validTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/gif', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      alert('Formato no válido. Por favor usa: JPG, PNG, GIF o WEBP');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('La imagen no debe superar los 5MB');
      return;
    }

    setIsLoading(true);

    // Crear URL temporal para vista previa
    const imageUrl = URL.createObjectURL(file);
    
    setTimeout(() => {
      setPhotoUrl(imageUrl);
      setIsLoading(false);
      if (onPhotoChange) {
        onPhotoChange(imageUrl);
      }
    }, 300);
  };

  // Abrir el selector de archivos
  const handleButtonClick = () => {
    fileInputRef.current.click();
  };

  return (
    <div style={{ width }}>
      <div 
        className="card border-0 shadow-sm rounded-4 overflow-hidden"
        style={{ 
          height: totalHeight,
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          cursor: 'pointer'
        }}
      >
        
        {/* HEADER - área azul con gradiente */}
        <div 
          style={{ 
            height: blueHeight,
            background: 'linear-gradient(135deg, #63AFB3, #4E73DF)',
            borderRadius: '16px 16px 0 0'
          }} 
        />

        {/* BODY - área blanca */}
        <div 
          className="card-body text-center"
          style={{ 
            height: whiteHeight,
            overflow: 'auto',
            paddingTop: '80px',
            borderRadius: '0 0 16px 16px'
          }}
        >

          {/* FOTO con efecto de carga */}
          <div 
            className="position-absolute"
            style={{
              top: blueHeight,
              left: '50%',
              transform: 'translate(-50%, -50%)',
              zIndex: 2
            }}
          >
            {isLoading ? (
              <div 
                className="rounded-circle bg-light d-flex align-items-center justify-content-center shadow-sm"
                style={{ width: `${photoSize}px`, height: `${photoSize}px` }}
              >
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            ) : (
              <img 
                src={photoUrl} 
                alt="Profile" 
                className="rounded-circle border border-3 border-white shadow-sm"
                style={{ width: `${photoSize}px`, height: `${photoSize}px`, objectFit: 'cover' }}
              />
            )}
          </div>

          {/* NOMBRE */}
          <h5 
            className="fw-bold text-truncate"
            style={{ 
              marginTop: `${photoSize/2 + 20}px`,
              marginBottom: '10px',
              maxWidth: '100%'
            }}
            title={userName}
          >
            {userName}
          </h5>

          <p className="text-muted small mb-3">active or inactive user</p>

          {/* Input de archivo oculto */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg, image/png, image/jpg, image/gif, image/webp"
            style={{ display: 'none' }}
            onChange={handleFileChange}
          />

          {/* Botón para cambiar foto */}
          <button 
            className="btn btn-outline-primary btn-sm px-3 rounded-pill"
            onClick={handleButtonClick}
            disabled={isLoading}
          >
            {isLoading ? 'Loading...' : 'Change Photo'}
          </button>

        </div>
      </div>
    </div>
  );
}