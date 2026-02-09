import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import CameraCapture from '../components/features/CameraCapture';
import NutritionCard from '../components/features/NutritionCard';
import { analyzeFood } from '../services/nutritionService';
import { saveFoodLog } from '../services/foodLogService';
import { getProfile } from '../services/profileService';

export default function Scanner() {
    const { currentUser } = useAuth();
    const [showCamera, setShowCamera] = useState(false);
    const [capturedImage, setCapturedImage] = useState(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [nutritionData, setNutritionData] = useState(null);
    const [profile, setProfile] = useState(null);

    useEffect(() => {
        getProfile(currentUser.uid).then(setProfile).catch(console.error);
    }, [currentUser.uid]);

    const handleCapture = (imageData) => {
        setCapturedImage(imageData);
        setShowCamera(false);
    };

    const handleAnalyze = async () => {
        if (!capturedImage) return;
        setIsAnalyzing(true);
        try {
            const result = await analyzeFood(capturedImage, profile);
            setNutritionData(result);
            await saveFoodLog(currentUser.uid, result);
        } catch (error) {
            console.error("Analysis failed", error);
            alert("Failed to analyze food. Please try again.");
        } finally {
            setIsAnalyzing(false);
        }
    };

    const handleReset = () => {
        setCapturedImage(null);
        setNutritionData(null);
    };

    return (
        <div className="container">
            {showCamera && (
                <CameraCapture
                    onCapture={handleCapture}
                    onClose={() => setShowCamera(false)}
                />
            )}

            <header style={{ marginBottom: '1.5rem' }}>
                <h2>Food Scanner</h2>
            </header>

            <main>
                {nutritionData ? (
                    <NutritionCard data={nutritionData} onReset={handleReset} />
                ) : !capturedImage ? (
                    <div className="card" style={{
                        borderStyle: 'dashed',
                        borderColor: 'var(--border-subtle)',
                        textAlign: 'center',
                        padding: '4rem 1rem'
                    }}>
                        <p style={{ color: 'var(--text-muted)' }}>Snap a photo of your meal</p>
                        <button
                            className="btn-primary"
                            style={{ marginTop: '1.5rem' }}
                            onClick={() => setShowCamera(true)}
                        >
                            📸 Open Camera
                        </button>
                    </div>
                ) : (
                    <div className="card">
                        <img
                            src={capturedImage}
                            alt="Captured Food"
                            style={{ width: '100%', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem' }}
                        />

                        {isAnalyzing ? (
                            <div style={{ textAlign: 'center', padding: '1rem' }}>
                                <div className="spinner" style={{ marginBottom: '1rem', fontSize: '2rem' }}>⌛</div>
                                <p>Analyzing nutritional content...</p>
                            </div>
                        ) : (
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <button
                                    className="btn-primary"
                                    style={{ backgroundColor: 'var(--text-muted)' }}
                                    onClick={() => setCapturedImage(null)}
                                >
                                    Retake
                                </button>
                                <button
                                    className="btn-primary"
                                    onClick={handleAnalyze}
                                >
                                    Analyze Food
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </main>
        </div>
    );
}
