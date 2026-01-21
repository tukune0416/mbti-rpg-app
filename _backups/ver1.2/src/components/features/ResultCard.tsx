import React, { useState } from 'react';
import type { Job, Stats, JobCompatibility } from '../../types';
import { jobs, realWorldStatsMap } from '../../lib/mbtiCalculator';

interface ResultCardProps {
    job: Job & { finalStats: Stats, baseStats: Stats, bonusStats: Stats };
    onReincarnate?: () => void; // Deprecated or mapped to Real World View
    onReturnTitle: () => void;
    isZukanMode?: boolean;
}

export const ResultCard: React.FC<ResultCardProps> = ({ job, onReturnTitle, isZukanMode = false }) => {
    const [showRealWorld, setShowRealWorld] = useState(false);
    const maxStat = 5.0;

    // Partner Info
    const getJobInfo = (compat: JobCompatibility) => jobs[compat.code];
    const goodPartner = getJobInfo(job.goodMatch);
    const badPartner = getJobInfo(job.badMatch);

    // Real World View Overlay
    if (showRealWorld) {
        return (
            <div className="real-world-overlay" style={{
                position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                background: 'rgba(0,0,0,0.95)', zIndex: 100, color: 'white',
                overflowY: 'auto', // Allow whole page to scroll
                padding: '40px 20px', fontFamily: 'sans-serif'
            }}>
                <h1 style={{ textAlign: 'center', color: '#4488ff', marginBottom: '30px', marginTop: '20px' }}>REAL WORLD SKILL REPORT</h1>

                <div className="rpg-window" style={{
                    maxWidth: '800px', width: '100%', margin: '0 auto',
                    border: '4px double #4488ff', boxShadow: '0 0 20px rgba(68,136,255,0.5)',
                    padding: '40px', background: 'rgba(0,0,0,0.8)' // Ensure readability
                }}>
                    <h2 style={{ textAlign: 'center', color: '#4488ff', borderBottom: '2px solid #4488ff', paddingBottom: '10px' }}>
                        REAL WORLD SKILL REPORT
                    </h2>
                    <h3 style={{ textAlign: 'center', marginTop: '1rem', color: '#ffcc00' }}>
                        {job.realWorld.title}
                    </h3>
                    <p style={{ lineHeight: '1.6', fontSize: '1rem', marginBottom: '2rem' }}>
                        {job.realWorld.description}
                    </p>

                    <div style={{ marginBottom: '2rem', background: 'rgba(255,255,255,0.05)', padding: '20px', borderRadius: '8px' }}>
                        <h4 style={{ color: '#88ccff', marginBottom: '1rem', borderBottom: '1px solid #4488ff' }}>▼ 能力分析 (ABILITY)</h4>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px' }}>
                            {Object.entries(job.finalStats).map(([key, value]) => (
                                <div key={key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ color: '#ddd' }}>
                                        {key} <span style={{ color: '#aaa', fontSize: '0.8em' }}>({realWorldStatsMap[key as keyof Stats]})</span>
                                    </span>
                                    <span style={{ color: '#ffcc00', letterSpacing: '2px' }}>
                                        {'★'.repeat(Math.round(value))}<span style={{ color: '#444' }}>{'★'.repeat(5 - Math.round(value))}</span>
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div style={{ marginBottom: '2rem' }}>
                        <h4 style={{ color: '#88ccff', marginBottom: '0.5rem', borderBottom: '1px solid #4488ff' }}>▼ 特徴 (TRAITS)</h4>
                        <ul style={{ paddingLeft: '1.5rem', margin: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                            {job.realWorld.traits?.map((t, i) => <li key={i}>{t}</li>)}
                        </ul>
                    </div>

                    <div style={{ marginBottom: '2rem' }}>
                        <h4 style={{ color: '#88ccff', marginBottom: '0.5rem', borderBottom: '1px solid #4488ff' }}>▼ 強み (STRENGTHS)</h4>
                        <ul style={{ paddingLeft: '1.5rem', margin: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                            {job.realWorld.strengths?.map((s, i) => <li key={i}>{s}</li>)}
                        </ul>
                    </div>

                    <div style={{ marginBottom: '2rem' }}>
                        <h4 style={{ color: '#88ccff', marginBottom: '0.5rem', borderBottom: '1px solid #4488ff' }}>▼ 仕事のスタイル (WORK STYLE)</h4>
                        <p>{job.realWorld.workStyle}</p>
                    </div>

                    <div style={{ marginBottom: '2rem' }}>
                        <h4 style={{ color: '#88ccff', marginBottom: '0.5rem', borderBottom: '1px solid #4488ff' }}>▼ パートナーシップ</h4>
                        <p style={{ fontStyle: 'italic', color: '#bdf' }}>{job.realWorld.compatibilityAdvice}</p>
                    </div>

                    <div style={{ textAlign: 'center', marginTop: '40px' }}>
                        <button
                            onClick={() => setShowRealWorld(false)}
                            className="rpg-button"
                            style={{ padding: '15px 50px', fontSize: '1.1rem' }}
                        >
                            戻る
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="result-container" style={{
            textAlign: 'center', color: 'white', height: '100vh', overflowY: 'auto',
            background: '#2d1b2e', padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center'
        }}>
            <h2 style={{ fontFamily: 'var(--font-header)', color: '#ffcc00', textShadow: '2px 2px 0 #000', marginBottom: '20px' }}>
                {isZukanMode ? 'JOB DATA' : 'ADVENTURER REGISTERED!'}
            </h2>

            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '40px', width: '100%', maxWidth: '1000px' }}>

                {/* LEFT COLUMN: Image & Stats */}
                <div style={{ flex: 1, minWidth: '300px' }}>
                    <img
                        src={job.image}
                        alt={job.title}
                        style={{ height: '300px', objectFit: 'contain', border: '4px double white', background: 'rgba(0,0,0,0.5)', marginBottom: '20px' }}
                    />

                    {/* Stats Block (Stacked) */}
                    <div className="stats-box" style={{
                        border: '2px solid white', padding: '15px',
                        backgroundColor: 'rgba(0,0,0,0.5)', marginBottom: '20px', textAlign: 'left'
                    }}>
                        <h3 style={{ borderBottom: '1px solid white', paddingBottom: '5px', marginBottom: '10px' }}>STATUS</h3>

                        {Object.entries(job.baseStats).map(([key, baseVal]) => {
                            const bonusVal = job.bonusStats[key as keyof Stats];
                            // const totalVal = baseVal + bonusVal; 
                            // Using flex to stack bars
                            const basePct = (baseVal / maxStat) * 100;
                            const bonusPct = (bonusVal / maxStat) * 100;

                            return (
                                <div key={key} style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
                                    <span style={{ width: '40px', fontWeight: 'bold', color: '#aaa' }}>{key}</span>
                                    <div style={{ flex: 1, background: '#333', height: '15px', marginRight: '10px', display: 'flex' }}>
                                        {/* Base Stat (Blue) */}
                                        <div style={{ width: `${basePct}%`, height: '100%', background: '#0088ff' }} />
                                        {/* Bonus Stat (Gold) */}
                                        <div style={{ width: `${bonusPct}%`, height: '100%', background: '#ffd700' }} />
                                    </div>
                                    <span style={{ width: '40px', textAlign: 'right', fontWeight: 'bold' }}>
                                        <span style={{ color: 'white' }}>{baseVal.toFixed(1)}</span>
                                        {bonusVal > 0 && <span style={{ color: '#ffd700', fontSize: '0.8rem' }}> +{bonusVal.toFixed(1)}</span>}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* RIGHT COLUMN: Description & Compatibility */}
                <div style={{ flex: 1, minWidth: '300px', textAlign: 'left' }}>

                    <h1 style={{ fontSize: '2rem', margin: '0 0 10px 0', color: '#4488ff', fontFamily: 'var(--font-header)' }}>
                        [{job.code}] {job.title}
                    </h1>
                    <p style={{ fontStyle: 'italic', color: '#aaa', marginBottom: '20px' }}>{job.description}</p>

                    <div style={{ background: 'rgba(255,255,255,0.1)', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
                        <h3 style={{ color: '#ffcc00', borderBottom: '1px solid #555', marginBottom: '10px' }}>CHARACTER</h3>
                        <p style={{ lineHeight: '1.8' }}>{job.detailedDescription}</p>
                    </div>

                    <div style={{ marginBottom: '20px' }}>
                        <h3 style={{ color: '#ffcc00', borderBottom: '1px solid #555', marginBottom: '10px' }}>BATTLE STYLE</h3>
                        <ul style={{ paddingLeft: '20px', lineHeight: '1.6' }}>
                            {job.playStyle.map((text, i) => (
                                <li key={i} style={{ marginBottom: '5px' }}>{text}</li>
                            ))}
                        </ul>
                    </div>

                    {/* Compatibility Block (Extended) */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '15px' }}>

                        {/* GOOD MATCH */}
                        <div style={{ border: '2px solid #44ff44', padding: '15px', background: 'rgba(0,50,0,0.3)', borderRadius: '4px' }}>
                            <div style={{ color: '#44ff44', fontWeight: 'bold', marginBottom: '10px', borderBottom: '1px solid #44ff44', display: 'flex', justifyContent: 'space-between' }}>
                                <span>★ BEST PARTNER: {goodPartner.title}</span>
                                <span style={{ fontSize: '0.8rem' }}>[{goodPartner.code}]</span>
                            </div>
                            <div style={{ display: 'flex', gap: '15px' }}>
                                <div style={{ minWidth: '80px', width: '80px', height: '80px', background: '#000', borderRadius: '50%', overflow: 'hidden' }}>
                                    <img src={goodPartner.image} alt="partner" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                </div>
                                <div style={{ fontSize: '0.9rem' }}>
                                    <div style={{ color: '#88ff88', marginBottom: '5px' }}>
                                        <strong>相性:</strong> {job.goodMatch.relationText}
                                    </div>
                                    <div style={{ color: '#ddd' }}>
                                        <strong>スタイル:</strong> {goodPartner.playStyle[0]}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* BAD MATCH */}
                        <div style={{ border: '2px solid #ff4444', padding: '15px', background: 'rgba(50,0,0,0.3)', borderRadius: '4px' }}>
                            <div style={{ color: '#ff4444', fontWeight: 'bold', marginBottom: '10px', borderBottom: '1px solid #ff4444', display: 'flex', justifyContent: 'space-between' }}>
                                <span>× CAUTION: {badPartner.title}</span>
                                <span style={{ fontSize: '0.8rem' }}>[{badPartner.code}]</span>
                            </div>
                            <div style={{ display: 'flex', gap: '15px' }}>
                                <div style={{ minWidth: '80px', width: '80px', height: '80px', background: '#000', borderRadius: '50%', overflow: 'hidden' }}>
                                    <img src={badPartner.image} alt="partner" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                </div>
                                <div style={{ fontSize: '0.9rem' }}>
                                    <div style={{ color: '#ff8888', marginBottom: '5px' }}>
                                        <strong>相性:</strong> {job.badMatch.relationText}
                                    </div>
                                    <div style={{ color: '#ddd' }}>
                                        <strong>スタイル:</strong> {badPartner.playStyle[0]}
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>

                </div>
            </div>

            <div style={{ marginTop: '30px', display: 'flex', gap: '20px' }}>
                <button
                    onClick={onReturnTitle}
                    style={{
                        padding: '10px 30px', borderRadius: '4px',
                        background: 'transparent', border: '2px solid white'
                    }}
                >
                    {isZukanMode ? '図鑑に戻る' : 'タイトルへ'}
                </button>

                {!isZukanMode && (
                    <button
                        onClick={() => setShowRealWorld(true)}
                        style={{
                            padding: '15px 40px',
                            background: 'linear-gradient(to bottom, #aa0000, #550000)',
                            border: '4px double white', color: '#ffcc00', fontWeight: 'bold'
                        }}
                    >
                        現実世界に転生する
                    </button>
                )}
            </div>
        </div>
    );
};
