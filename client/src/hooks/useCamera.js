import { useState, useRef, useEffect, useCallback } from 'react';

export function useCamera() {
    const videoRef = useRef(null);
    const streamRef = useRef(null);
    const [error, setError] = useState(null);
    const [isActive, setIsActive] = useState(false);

    const startCamera = useCallback(async (facingMode = 'environment') => {
        try {
            setError(null);
            if (streamRef.current) {
                streamRef.current.getTracks().forEach(track => track.stop());
            }

            const constraints = {
                video: {
                    facingMode: facingMode,
                    width: { ideal: 1280 },
                    height: { ideal: 720 }
                },
                audio: false
            };

            const stream = await navigator.mediaDevices.getUserMedia(constraints);
            streamRef.current = stream;
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
            }
            setIsActive(true);
        } catch (err) {
            console.error("Error accessing camera:", err);
            setError(err.message || 'Could not access camera');
            setIsActive(false);
        }
    }, []);

    const stopCamera = useCallback(() => {
        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
            streamRef.current = null;
        }
        if (videoRef.current) {
            videoRef.current.srcObject = null;
        }
        setIsActive(false);
    }, []);

    const takePhoto = useCallback(() => {
        if (!videoRef.current || !streamRef.current) return null;

        const video = videoRef.current;
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;

        const ctx = canvas.getContext('2d');
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

        // Return buffer as data URL
        return canvas.toDataURL('image/jpeg', 0.9);
    }, []);

    useEffect(() => {
        // Cleanup on unmount
        return () => stopCamera();
    }, [stopCamera]);

    return {
        videoRef,
        startCamera,
        stopCamera,
        takePhoto,
        error,
        isActive
    };
}
