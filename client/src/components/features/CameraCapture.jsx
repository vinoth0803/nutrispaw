import { useEffect } from 'react';
import { useCamera } from '../../hooks/useCamera';

export default function CameraCapture({ onCapture, onClose }) {
    const { videoRef, startCamera, stopCamera, takePhoto, error, isActive } = useCamera();

    useEffect(() => {
        startCamera();
        return () => stopCamera();
    }, [startCamera, stopCamera]);

    const handleSnap = () => {
        const photoData = takePhoto();
        if (photoData) {
            stopCamera();
            onCapture(photoData);
        }
    };

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            backgroundColor: 'black',
            zIndex: 1000,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center'
        }}>
            {/* Viewfinder */}
            <video
                ref={videoRef}
                autoPlay
                playsInline
                style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                }}
                muted
            />

            {/* Overlays */}
            <div style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                zIndex: 1001
            }}>
                <button
                    onClick={onClose}
                    style={{
                        background: 'rgba(0,0,0,0.5)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '50%',
                        width: '40px',
                        height: '40px',
                        fontSize: '1.2rem',
                        cursor: 'pointer'
                    }}
                >
                    ✕
                </button>
            </div>

            {error && (
                <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    color: 'white',
                    background: 'rgba(255,0,0,0.5)',
                    padding: '1rem',
                    borderRadius: '8px'
                }}>
                    {error}
                </div>
            )}

            {/* Controls */}
            <div style={{
                position: 'absolute',
                bottom: '2rem',
                width: '100%',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '2rem'
            }}>
                <button
                    onClick={handleSnap}
                    disabled={!isActive}
                    style={{
                        width: '70px',
                        height: '70px',
                        borderRadius: '50%',
                        border: '4px solid white',
                        backgroundColor: 'rgba(255,255,255,0.3)',
                        cursor: 'pointer'
                    }}
                    aria-label="Take Photo"
                >
                    <div style={{
                        width: '100%',
                        height: '100%',
                        borderRadius: '50%',
                        backgroundColor: 'white',
                        transform: 'scale(0.8)'
                    }} />
                </button>
            </div>
        </div>
    );
}
