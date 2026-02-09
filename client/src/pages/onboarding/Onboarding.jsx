import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { saveProfile } from '../../services/profileService';
import { generateWorkoutPlan, generateDietPlan } from '../../services/planService';

// Sub-components (could be separate files, but defined here for brevity or internal components)
import BasicInfo from './BasicInfo';
import Goals from './Goals';
import Activity from './Activity';
import Lifestyle from './Lifestyle';
import DietPreferences from './DietPreferences';

export default function Onboarding() {
    const { currentUser } = useAuth();
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        basicInfo: {},
        goals: '',
        activityType: '',
        level: '',
        lifestyle: {},
        dietPreferences: {}
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const updateData = (section, data) => {
        setFormData(prev => ({ ...prev, [section]: data }));
    };

    const nextStep = () => setStep(s => s + 1);
    const prevStep = () => setStep(s => s - 1);

    const handleSubmit = async () => {
        setIsSubmitting(true);
        try {
            // Save Profile
            await saveProfile(currentUser.uid, formData);

            // Trigger initial plan generation in background or show loading
            // For now, generate and then redirect
            await Promise.all([
                generateWorkoutPlan(currentUser.uid, formData),
                generateDietPlan(currentUser.uid, formData, formData.dietPreferences)
            ]);

            navigate('/');
        } catch (error) {
            console.error("Onboarding failed", error);
            alert("Something went wrong. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <header style={{ marginBottom: '2rem', textAlign: 'center' }}>
                <h1 style={{ color: 'var(--color-primary)' }}>Welcome to NutriSnap Coach</h1>
                <p style={{ color: 'var(--text-muted)' }}>Step {step} of 5</p>
                <div style={{
                    width: '100%',
                    height: '4px',
                    background: 'var(--border-subtle)',
                    marginTop: '1rem',
                    borderRadius: '2px',
                    overflow: 'hidden'
                }}>
                    <div style={{
                        width: `${(step / 5) * 100}%`,
                        height: '100%',
                        background: 'var(--color-primary)',
                        transition: 'width 0.3s ease'
                    }} />
                </div>
            </header>

            <main style={{ flex: 1 }}>
                {step === 1 && <BasicInfo data={formData.basicInfo} onNext={(d) => { updateData('basicInfo', d); nextStep(); }} />}
                {step === 2 && <Goals data={formData.goals} onNext={(d) => { updateData('goals', d); nextStep(); }} onBack={prevStep} />}
                {step === 3 && <Activity data={{ type: formData.activityType, level: formData.level }} onNext={(d) => { updateData('activityType', d.type); updateData('level', d.level); nextStep(); }} onBack={prevStep} />}
                {step === 4 && <Lifestyle data={formData.lifestyle} onNext={(d) => { updateData('lifestyle', d); nextStep(); }} onBack={prevStep} />}
                {step === 5 && <DietPreferences
                    data={formData.dietPreferences}
                    onNext={(d) => { updateData('dietPreferences', d); }}
                    onSubmit={handleSubmit}
                    onBack={prevStep}
                    loading={isSubmitting}
                />}
            </main>
        </div>
    );
}
