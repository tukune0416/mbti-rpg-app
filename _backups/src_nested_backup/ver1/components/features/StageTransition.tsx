import React, { useEffect } from 'react';

interface StageTransitionProps {
    stage: number;
    title: string;
    onNext: () => void;
}

export const StageTransition: React.FC<StageTransitionProps> = ({ stage, title, onNext }) => {

    // Auto advance after 3 seconds, or can be click to advance
    useEffect(() => {
        const timer = setTimeout(() => {
            // onNext(); // Let's make it manual click for better UX, or wait 3s
        }, 4000);
        return () => clearTimeout(timer);
    }, [onNext]);

    return (
        <div
            onClick={onNext}
            style={{
                width: '100vw', height: '100vh', background: 'black', color: 'white',
                display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
                textAlign: 'center', padding: '20px', cursor: 'pointer'
            }}
        >
            <h1 style={{
                fontFamily: 'var(--font-header)', fontSize: '3rem', color: '#ffcc00', marginBottom: '30px',
                animation: 'fadeIn 1s ease-in'
            }}>
                STAGE {stage}
            </h1>
            <h2 style={{ fontSize: '2rem', marginBottom: '50px' }}>{title}</h2>

            <p style={{ fontSize: '1.2rem', color: '#aaa', animation: 'pulse 2s infinite' }}>
                Click to Start...
            </p>

            <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(-20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse { 0% { opacity: 0.5; } 50% { opacity: 1; } 100% { opacity: 0.5; } }
      `}</style>
        </div>
    );
};
