import React, { useEffect } from 'react';

interface StageTransitionProps {
    stage: number;
    title: string;
    narrative: string;
    onNext: () => void;
}

export const StageTransition: React.FC<StageTransitionProps> = ({ stage, title, narrative, onNext }) => {

    // Auto advance after 5 seconds for narrative read
    useEffect(() => {
        // const timer = setTimeout(onNext, 6000);
        // return () => clearTimeout(timer);
    }, [onNext]);

    return (
        <div
            onClick={onNext}
            style={{
                width: '100vw', height: '100vh', background: 'black', color: 'white',
                display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
                textAlign: 'center', padding: '40px', cursor: 'pointer'
            }}
        >
            <h1 style={{
                fontFamily: 'var(--font-header)', fontSize: '3rem', color: '#ffcc00', marginBottom: '40px',
                animation: 'fadeIn 1s ease-in'
            }}>
                STAGE {stage}: {title}
            </h1>

            {/* Narrative Text */}
            <div style={{
                maxWidth: '800px', fontSize: '1.4rem', lineHeight: '1.8',
                fontFamily: 'serif', whiteSpace: 'pre-line',
                animation: 'fadeInText 2s ease-in 0.5s forwards', opacity: 0
            }}>
                {narrative}
            </div>

            <p style={{
                marginTop: '60px',
                fontSize: '1rem', color: '#666', animation: 'pulse 2s infinite'
            }}>
                Click to Start...
            </p>

            <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(-20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeInText { from { opacity: 0; } to { opacity: 1; } }
        @keyframes pulse { 0% { opacity: 0.5; } 50% { opacity: 1; } 100% { opacity: 0.5; } }
      `}</style>
        </div>
    );
};
