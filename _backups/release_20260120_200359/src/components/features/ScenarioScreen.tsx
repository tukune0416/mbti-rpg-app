import React, { useState } from 'react';
import type { Question, Answer } from '../../types';

interface ScenarioScreenProps {
    question: Question;
    currentQIndex: number;
    totalQuestions: number;
    onAnswer: (answer: Answer) => void;
}

export const ScenarioScreen: React.FC<ScenarioScreenProps> = ({ question, currentQIndex, totalQuestions, onAnswer }) => {
    const [showHint, setShowHint] = useState(false);

    // Calculate generic progress for the "HP Bar"
    const progressPercent = ((currentQIndex + 1) / totalQuestions) * 100;

    // Audio Logic
    const [displayedText, setDisplayedText] = useState('');

    React.useEffect(() => {
        // Reset text when question changes
        setDisplayedText('');
        let i = 0;
        const fullText = question.narrative;

        // Play Sound Effect Logic
        const playSound = () => {
            try {
                // Using generic logic. User must place 'se_message.mp3' in public/assets
                const audio = new Audio('/assets/bgm/se_message.mp3');
                audio.volume = 0.5;
                audio.play().catch(e => console.warn("SE Playback failed:", e));
            } catch (e) {
                console.warn("SE Playback error:", e);
            }
        };

        // Play initial sound
        playSound();

        // Typewriter Effect
        const intervalId = setInterval(() => {
            const char = fullText[i];

            // Check for newline to play sound again for the next line
            if (char === '\n') {
                playSound();
            }

            setDisplayedText(fullText.substring(0, i + 1));
            i++;
            if (i >= fullText.length) {
                clearInterval(intervalId);
            }
        }, 50); // Speed: 50ms per char

        return () => clearInterval(intervalId);
    }, [question.narrative]);

    return (
        <div className="scenario-screen" style={{
            display: 'flex', flexDirection: 'column', height: '100vh', width: '100vw',
            background: '#2d1b2e', color: 'white', fontFamily: 'var(--font-main)',
            position: 'relative', overflow: 'hidden'
        }}>

            {/* HEADER: Stage Info & HP Bar */}
            <div style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '10px 20px', borderBottom: '4px double white', background: 'rgba(0,0,0,0.8)'
            }}>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontSize: '1.2rem', color: '#ffcc00' }}>{question.stageTitle}</span>
                    <span style={{ fontSize: '1rem' }}>LV. {currentQIndex + 1}</span>
                </div>

                {/* HP Bar */}
                <div style={{ width: '300px', border: '2px solid white', padding: '2px' }}>
                    <div style={{
                        background: 'linear-gradient(to right, #00ff00, #008800)',
                        height: '20px',
                        width: `${progressPercent}%`,
                        transition: 'width 0.3s ease'
                    }} />
                </div>
            </div>

            {/* MAIN VISUAL AREA */}
            <div style={{
                flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center',
                backgroundImage: `url('${question.sceneImage}')`,
                backgroundSize: 'contain', backgroundPosition: 'center', backgroundRepeat: 'no-repeat',
                backgroundColor: '#000', // Fill empty space
                position: 'relative'
            }}>
                {/* NARRATIVE BOX (Overlay) */}
                <div style={{
                    position: 'absolute', bottom: '20px', left: '50%', transform: 'translateX(-50%)',
                    width: '90%', maxWidth: '800px',
                    background: 'rgba(0, 0, 0, 0.7)', // Increased transparency (was 0.85)
                    border: '4px double white', padding: '20px',
                    fontSize: '1.1rem', lineHeight: '1.6', borderRadius: '4px',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.5)', zIndex: 10,
                    minHeight: '100px' // Prevent collapse
                }}>
                    <p style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{displayedText}</p>
                </div>
            </div>

            {/* BOTTOM AREA (Reference Image Layout) */}
            <div style={{
                height: '35%', minHeight: '250px',
                borderTop: '4px double white', background: '#2d1b2e', // Outer bg
                padding: '20px',
                display: 'flex', gap: '20px'
            }}>

                {/* LEFT PANEL: Question & Hint */}
                <div style={{
                    flex: 1,
                    background: '#001133', // Dark Blue
                    border: '2px solid white', borderRadius: '4px',
                    padding: '15px',
                    display: 'flex', flexDirection: 'column',
                    position: 'relative'
                }}>
                    <h3 style={{ color: '#ffcc00', margin: '0 0 10px 0', fontSize: '1.1rem' }}>{question.sceneTitle}</h3>
                    <div style={{ height: '2px', background: 'linear-gradient(to right, #4488ff, transparent)', marginBottom: '15px' }} />

                    <div style={{ fontSize: '1.2rem', lineHeight: '1.4', flex: 1 }}>
                        {question.questionText}
                    </div>

                    <button
                        onClick={() => setShowHint(!showHint)}
                        style={{
                            alignSelf: 'flex-start',
                            fontSize: '0.9rem', color: '#88aabb', background: 'transparent', border: 'none',
                            cursor: 'pointer', display: 'flex', alignItems: 'center', padding: 0,
                            marginTop: '10px'
                        }}
                    >
                        <span style={{ marginRight: '5px' }}>▶</span>
                        <span style={{ textDecoration: 'underline' }}>「現実でいうと？」のヒントを見る</span>
                    </button>

                    {showHint && (
                        <div style={{
                            position: 'absolute', bottom: '40px', left: '10px', right: '10px',
                            background: 'rgba(0,0,0,0.95)', border: '1px solid #aaa', padding: '10px',
                            borderRadius: '4px', color: '#ffcc00', fontSize: '0.9rem', zIndex: 20
                        }}>
                            {question.realWorldContext}
                        </div>
                    )}
                </div>

                {/* RIGHT PANEL: Options Grid */}
                <div style={{
                    flex: 1,
                    display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr', gap: '10px'
                }}>
                    {question.options.map((opt, idx) => (
                        <button
                            key={idx}
                            onClick={() => onAnswer(opt)}
                            style={{
                                background: '#001133', // Dark Blue
                                border: '2px solid white', borderRadius: '4px',
                                color: 'white', textAlign: 'left', padding: '10px',
                                display: 'flex', flexDirection: 'column',
                                cursor: 'pointer', transition: 'transform 0.1s',
                                position: 'relative'
                            }}
                            onMouseEnter={(e) => { e.currentTarget.style.background = '#002255' }}
                            onMouseLeave={(e) => { e.currentTarget.style.background = '#001133' }}
                            onMouseDown={(e) => { e.currentTarget.style.transform = 'scale(0.98)' }}
                            onMouseUp={(e) => { e.currentTarget.style.transform = 'scale(1)' }}
                        >
                            <div style={{
                                color: '#ffcc00', fontWeight: 'bold', marginBottom: '5px',
                                fontSize: '1rem'
                            }}>
                                {opt.label}
                            </div>
                            <div style={{ fontSize: '0.9rem', lineHeight: '1.3' }}>
                                {opt.text}
                            </div>
                        </button>
                    ))}
                </div>

            </div>
        </div>
    );
};
