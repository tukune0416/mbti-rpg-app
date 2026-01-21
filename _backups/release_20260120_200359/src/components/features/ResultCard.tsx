import React, { useState, useRef } from 'react';
import type { Job, Stats, JobCompatibility } from '../../types';
import { jobs, realWorldStatsMap } from '../../lib/mbtiCalculator';
import html2canvas from 'html2canvas';
import { ShareCard } from './ShareCard';

interface ResultCardProps {
    job: Job & { finalStats: Stats, baseStats: Stats, bonusStats: Stats };
    onReincarnate?: () => void;
    onReturnTitle: () => void;
    isZukanMode?: boolean;
}

export const ResultCard: React.FC<ResultCardProps> = ({ job, onReturnTitle, isZukanMode = false }) => {
    const [showRealWorld, setShowRealWorld] = useState(false);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [isRare, setIsRare] = useState(false); // State for Rare Card (Kira)
    const shareCardRef = useRef<HTMLDivElement>(null);

    const handleDownloadImage = async () => {
        if (!shareCardRef.current) return;

        // Determine rarity (10% chance)
        const rarePull = Math.random() < 0.1;
        setIsRare(rarePull);

        // Wait for React to render the rare state update before capturing
        setTimeout(async () => {
            try {
                // Using html2canvas to capture the hidden div
                const canvas = await html2canvas(shareCardRef.current!, {
                    scale: 2, // 2x resolution
                    backgroundColor: '#2d1b2e', // Force background color
                    useCORS: true, // For loading images
                    logging: true,
                    allowTaint: false,
                    imageTimeout: 15000,
                });

                canvas.toBlob((blob) => {
                    if (!blob) {
                        throw new Error('Canvas is empty');
                    }
                    const url = URL.createObjectURL(blob);
                    setPreviewUrl(url); // Show preview
                }, 'image/jpeg', 0.9);

            } catch (error) {
                console.error('Failed to generate image:', error);
                alert(`画像の生成に失敗しました。\nエラー: ${error instanceof Error ? error.message : 'Unknown error'}`);
            }
        }, 100); // 100ms delay to allow re-render
    };

    // Close preview and revoke URL
    const closePreview = () => {
        if (previewUrl) {
            URL.revokeObjectURL(previewUrl);
            setPreviewUrl(null);
        }
    };

    const downloadFromPreview = () => {
        if (!previewUrl) return;
        const link = document.createElement('a');
        link.download = `mbti_rpg_card_${job.code}.jpg`;
        link.href = previewUrl;
        link.click();
    };

    // Partner Info
    const getJobInfo = (compat: JobCompatibility) => jobs[compat.code];
    const goodPartner = getJobInfo(job.goodMatch);
    const badPartner = getJobInfo(job.badMatch);

    // Real World View Overlay
    if (showRealWorld) {
        return (
            <div className="real-world-overlay" style={{
                position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                background: 'url(/assets/title_jobs_collage.png) center/cover no-repeat fixed', zIndex: 100, color: 'white',
                overflowY: 'auto',
                padding: '40px 20px', fontFamily: 'sans-serif'
            }}>
                <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.7)', zIndex: -1 }} />

                <h1 style={{ textAlign: 'center', color: '#4488ff', marginBottom: '30px', marginTop: '20px', textShadow: '2px 2px 4px black' }}>REAL WORLD SKILL REPORT</h1>

                <div className="rpg-window" style={{
                    maxWidth: '800px', width: '100%', margin: '0 auto',
                    border: '4px double #4488ff', boxShadow: '0 0 20px rgba(68,136,255,0.5)',
                    padding: '40px', background: 'rgba(0,0,0,0.85)'
                }}>
                    <h2 style={{ textAlign: 'center', color: '#4488ff', borderBottom: '2px solid #4488ff', paddingBottom: '10px' }}>
                        REAL WORLD SKILL REPORT
                    </h2>
                    <h2 style={{ textAlign: 'center', color: '#88ccff', fontSize: '2rem', marginBottom: '10px' }}>
                        [{job.code}]
                    </h2>

                    {/* Added Real World Image */}
                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '15px' }}>
                        <img
                            src={`/assets/split_(256x256)/real_${job.code}.png`}
                            alt={`${job.code} real world`}
                            style={{
                                width: '200px',
                                height: 'auto',
                                borderRadius: '8px',
                                border: '2px solid #555',
                                boxShadow: '0 0 10px rgba(0,0,0,0.5)'
                            }}
                        />
                    </div>

                    <h3 style={{ textAlign: 'center', marginTop: '0.5rem', color: '#ffcc00', fontSize: '1.5rem' }}>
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
                        <h4 style={{ color: '#88ccff', marginBottom: '0.5rem', borderBottom: '1px solid #4488ff' }}>▼ 日々の過ごし方のアドバイス</h4>
                        <p>{job.realWorld.spendingAdvice}</p>
                    </div>

                    <div style={{ marginBottom: '2rem' }}>
                        <h4 style={{ color: '#ff4444', marginBottom: '0.5rem', borderBottom: '1px solid #ff4444' }}>▼ 気をつけたいこと (CAUTION)</h4>
                        <p>{job.realWorld.caution}</p>
                    </div>

                    <div style={{ marginBottom: '2rem' }}>
                        <h4 style={{ color: '#88ccff', marginBottom: '0.5rem', borderBottom: '1px solid #4488ff' }}>▼ パートナーシップ</h4>
                        <p style={{ fontStyle: 'italic', color: '#bdf', whiteSpace: 'pre-wrap' }}>{job.realWorld.compatibilityAdvice}</p>
                    </div>

                    <div style={{ textAlign: 'center', marginTop: '40px', display: 'flex', justifyContent: 'center', gap: '20px' }}>
                        <button
                            onClick={() => setShowRealWorld(false)}
                            className="rpg-button"
                            style={{ padding: '15px 30px', fontSize: '1rem', background: 'transparent', border: '2px solid #555' }}
                        >
                            異世界へ戻る
                        </button>
                        {!isZukanMode && (
                            <button
                                onClick={onReturnTitle}
                                className="rpg-button"
                                style={{
                                    padding: '15px 50px', fontSize: '1.2rem',
                                    background: 'linear-gradient(to bottom, #4488ff, #224488)',
                                    border: '2px solid white', textShadow: '1px 1px 2px black',
                                    fontWeight: 'bold'
                                }}
                            >
                                旅を終える
                            </button>
                        )}
                    </div>
                </div>
            </div>
        );
    }

    // PREVIEW OVERLAY
    if (previewUrl) {
        return (
            <div style={{
                position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                background: 'rgba(0,0,0,0.85)', zIndex: 200,
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                padding: '20px'
            }}>
                <h2 style={{ color: '#fff', marginBottom: '10px' }}>カード完成！</h2>
                <div style={{
                    border: '4px solid #d4af37',
                    borderRadius: '8px',
                    boxShadow: '0 0 20px rgba(255, 215, 0, 0.3)',
                    maxWidth: '90%',
                    maxHeight: '80vh',
                    overflow: 'auto',
                    background: '#000'
                }}>
                    <img src={previewUrl} alt="Generated Card" style={{ maxWidth: '100%', height: 'auto', display: 'block' }} />
                </div>

                <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
                    <button
                        onClick={closePreview}
                        style={{
                            padding: '10px 20px', borderRadius: '4px',
                            background: '#555', color: '#fff', border: 'none', cursor: 'pointer',
                            fontSize: '1rem'
                        }}
                    >
                        閉じる
                    </button>
                    <button
                        onClick={downloadFromPreview}
                        style={{
                            padding: '10px 30px', borderRadius: '4px',
                            background: 'linear-gradient(to bottom, #d4af37, #aaaa00)', // Gold
                            color: '#fff', border: '2px solid #fff', cursor: 'pointer',
                            fontSize: '1rem', fontWeight: 'bold'
                        }}
                    >
                        保存する (JPG)
                    </button>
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
                    {/* Character Image with CSS Glow */}
                    <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
                        {/* Glow Effect */}
                        <div style={{
                            position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                            width: '350px', height: '350px',
                            background: 'radial-gradient(circle, rgba(255, 215, 0, 0.5) 0%, rgba(255, 215, 0, 0) 70%)',
                            borderRadius: '50%',
                            zIndex: 0,
                            filter: 'blur(20px)',
                            animation: 'pulse-glow 3s infinite ease-in-out'
                        }} />
                        <img
                            src={job.image}
                            alt={job.title}
                            style={{
                                height: '60vh', width: 'auto', objectFit: 'contain',
                                filter: 'drop-shadow(0 0 15px rgba(255,255,255,0.8))',
                                position: 'relative', zIndex: 1,
                                transform: 'translateY(20px)' // Slight offset to overlap/connect visually
                            }}
                        />
                    </div>

                    {/* Pentagonal Radar Chart */}
                    <div className="stats-box" style={{
                        position: 'relative', width: '500px', height: '500px', margin: '0 auto',
                        background: 'rgba(0,0,0,0.6)', borderRadius: '50%', border: '2px solid #555'
                    }}>
                        <svg viewBox="0 0 240 240" style={{ width: '100%', height: '100%' }}>
                            {/* Grid & Axes */}
                            {[1, 2, 3, 4, 5].map(r => (
                                <polygon key={r} points={
                                    Array.from({ length: 5 }).map((_, i) => {
                                        const angle = (Math.PI * 2 * i) / 5 - Math.PI / 2;
                                        const rad = (r / 5) * 100;
                                        return `${120 + rad * Math.cos(angle)},${120 + rad * Math.sin(angle)}`;
                                    }).join(' ')
                                } fill="none" stroke="#444" strokeWidth="1" />
                            ))}
                            {/* Axis Lines */}
                            {Array.from({ length: 5 }).map((_, i) => {
                                const angle = (Math.PI * 2 * i) / 5 - Math.PI / 2;
                                return (
                                    <line key={i} x1="120" y1="120"
                                        x2={120 + 100 * Math.cos(angle)} y2={120 + 100 * Math.sin(angle)}
                                        stroke="#444" strokeWidth="1" />
                                );
                            })}

                            {/* Base Stats Polygon (Blue - Filled) */}
                            <polygon points={
                                ['STR', 'INT', 'DEX', 'MND', 'CHA'].map((key, i) => {
                                    const val = job.baseStats[key as keyof Stats];
                                    const rad = (val / 5) * 100;
                                    const angle = (Math.PI * 2 * i) / 5 - Math.PI / 2;
                                    return `${120 + rad * Math.cos(angle)},${120 + rad * Math.sin(angle)}`;
                                }).join(' ')
                            } fill="rgba(0, 136, 255, 0.5)" stroke="#0088ff" strokeWidth="2" />

                            {/* Final Stats Polygon (Gold - Stroke only/Overlay) */}
                            <polygon points={
                                ['STR', 'INT', 'DEX', 'MND', 'CHA'].map((key, i) => {
                                    const val = job.finalStats[key as keyof Stats];
                                    const rad = (val / 5) * 100;
                                    const angle = (Math.PI * 2 * i) / 5 - Math.PI / 2;
                                    return `${120 + rad * Math.cos(angle)},${120 + rad * Math.sin(angle)}`;
                                }).join(' ')
                            } fill="rgba(255, 215, 0, 0.3)" stroke="#ffd700" strokeWidth="2" />

                            {/* Labels */}
                            {['STR', 'INT', 'DEX', 'MND', 'CHA'].map((label, i) => {
                                const angle = (Math.PI * 2 * i) / 5 - Math.PI / 2;
                                const x = 120 + 115 * Math.cos(angle);
                                const y = 120 + 115 * Math.sin(angle) + 5; // Adjustment for text centering
                                return (
                                    <text key={i} x={x} y={y} fill="#fff" fontSize="12" textAnchor="middle" fontWeight="bold">
                                        {label}
                                    </text>
                                );
                            })}
                        </svg>
                    </div>

                    {/* Numerical Stats Bars (Restored) */}
                    <div className="stats-box" style={{
                        border: '2px solid white', padding: '15px',
                        backgroundColor: 'rgba(0,0,0,0.5)', marginBottom: '20px', textAlign: 'left',
                        marginTop: '40px' // Added vertical spacing
                    }}>
                        <h3 style={{ borderBottom: '1px solid white', paddingBottom: '5px', marginBottom: '10px' }}>ステータス詳細 (STATUS)</h3>

                        {Object.entries(job.baseStats).map(([key, baseVal]) => {
                            const bonusVal = job.bonusStats[key as keyof Stats];
                            const maxStat = 5.0;
                            const basePct = (baseVal / maxStat) * 100;
                            const bonusPct = (bonusVal / maxStat) * 100;

                            return (
                                <div key={key} style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
                                    <span style={{ width: '120px', fontWeight: 'bold', color: '#aaa', fontSize: '0.8rem' }}>
                                        {key} <span style={{ fontSize: '0.7rem' }}>
                                            {key === 'STR' && '(力)'}
                                            {key === 'INT' && '(知力)'}
                                            {key === 'DEX' && '(器用さ)'}
                                            {key === 'MND' && '(精神力)'}
                                            {key === 'CHA' && '(魅力)'}
                                        </span>
                                    </span>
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
                        <p style={{ fontSize: '0.8rem', color: '#ffcc00', marginTop: '10px' }}>
                            ※ ステータスの黄色部分は今回の旅におけるあなたの選択によって変化した能力です
                        </p>
                    </div>
                </div>

                {/* RIGHT COLUMN: Description & Compatibility */}
                <div style={{ flex: 1, minWidth: '300px', textAlign: 'left' }}>

                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px', marginBottom: '20px', marginTop: '20px' }}>
                        <h1 style={{
                            margin: 0,
                            fontFamily: '"Press Start 2P", cursive',
                            fontSize: '3rem',
                            color: '#4488ff',
                            textShadow: '4px 4px 0px #000',
                            lineHeight: '1.2'
                        }}>
                            [{job.code}]
                        </h1>
                        <h1 style={{
                            margin: 0,
                            fontFamily: '"DotGothic16", sans-serif',
                            fontSize: '3rem',
                            color: '#fff',
                            textShadow: '2px 2px 0px #000, 0 0 10px rgba(255, 255, 255, 0.5)',
                            textAlign: 'center',
                            whiteSpace: 'nowrap'
                        }}>
                            {job.title}
                        </h1>
                    </div>
                    <p style={{ fontStyle: 'italic', color: '#aaa', marginBottom: '20px' }}>{job.description}</p>

                    <div style={{ background: 'rgba(255,255,255,0.1)', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
                        <h3 style={{ color: '#ffcc00', borderBottom: '1px solid #555', marginBottom: '10px' }}>CHARACTER</h3>
                        <p style={{ lineHeight: '1.8' }}>{job.detailedDescription}</p>
                    </div>

                    <div style={{ background: 'rgba(0,0,0,0.3)', padding: '15px', borderRadius: '8px', marginBottom: '20px', border: '1px solid #4488ff', fontSize: '0.9rem' }}>
                        <h3 style={{ color: '#4488ff', borderBottom: '1px solid #4488ff', marginBottom: '10px' }}>冒険の記録 (ADVENTURE LOG)</h3>

                        <p style={{ fontStyle: 'italic', marginBottom: '15px', color: '#ccc', whiteSpace: 'pre-line' }}>{job.rpgProfile.story}</p>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '10px', marginBottom: '15px' }}>
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <div style={{ flex: 1 }}>
                                    <strong style={{ display: 'block', color: '#88ccff' }}>▼ 役割 (ROLE)</strong>
                                    {job.rpgProfile.partyRole}
                                </div>
                                <div style={{ flex: 1 }}>
                                    <strong style={{ display: 'block', color: '#88ccff' }}>▼ 冒険スタイル (STYLE)</strong>
                                    {job.rpgProfile.adventureStyle}
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <div style={{ flex: 1 }}>
                                    <strong style={{ display: 'block', color: '#ff8888' }}>▼ 弱点 (WEAKNESS)</strong>
                                    {job.rpgProfile.weakness.name}
                                </div>
                                <div style={{ flex: 1 }}>
                                    <strong style={{ display: 'block', color: '#ffee88' }}>▼ 装備 (EQUIPMENT)</strong>
                                    <span style={{ fontSize: '1.1em', fontWeight: 'bold' }}>{job.rpgProfile.equipment}</span>
                                </div>
                            </div>
                        </div>

                        <div>
                            <div style={{ marginBottom: '10px' }}>
                                <strong style={{ color: '#ffcc00', border: '1px solid #ffcc00', padding: '2px 6px', borderRadius: '4px', fontSize: '0.8rem', marginRight: '5px' }}>常時発動スキル</strong>
                                <strong style={{ color: '#fff' }}>{job.rpgProfile.passiveSkill.name}</strong>
                                <p style={{ fontSize: '0.85rem', color: '#ddd', marginTop: '4px', paddingLeft: '10px', borderLeft: '2px solid #555' }}>
                                    {job.rpgProfile.passiveSkill.description}
                                </p>
                            </div>
                            <div>
                                <strong style={{ color: '#ff4444', border: '1px solid #ff4444', padding: '2px 6px', borderRadius: '4px', fontSize: '0.8rem', marginRight: '5px' }}>必殺技 (奥義)</strong>
                                <strong style={{ color: '#fff' }}>{job.rpgProfile.ultimateSkill.name}</strong>
                                <p style={{ fontSize: '0.85rem', color: '#ddd', marginTop: '4px', paddingLeft: '10px', borderLeft: '2px solid #555' }}>
                                    {job.rpgProfile.ultimateSkill.description}
                                </p>
                            </div>
                        </div>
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

            {/* Button Container - Lifted up to avoid cutoff */}
            <div style={{
                marginTop: '40px',
                marginBottom: '100px', // Extra space at bottom
                display: 'flex',
                flexDirection: 'column', // Changed to column to stack card button below
                gap: '20px',
                justifyContent: 'center', // Center buttons
                position: 'relative',
                zIndex: 10,
                alignItems: 'center'
            }}>
                <style>
                    {`
                        @keyframes pulseButton {
                            0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(255, 204, 0, 0.7); }
                            70% { transform: scale(1.05); box-shadow: 0 0 20px 10px rgba(255, 204, 0, 0); }
                            100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(255, 204, 0, 0); }
                        }
                    `}
                </style>

                {/* Top Row Buttons */}
                <div style={{ display: 'flex', gap: '20px', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <button
                        onClick={onReturnTitle}
                        style={{
                            padding: '10px 30px', borderRadius: '4px',
                            background: 'rgba(0,0,0,0.5)', border: '2px solid white',
                            color: 'white', cursor: 'pointer', fontSize: '1rem',
                            transition: 'all 0.3s'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                        onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(0,0,0,0.5)'}
                    >
                        {isZukanMode ? '図鑑に戻る' : '旅を終える'}
                    </button>

                    {!isZukanMode && (
                        <button
                            onClick={() => setShowRealWorld(true)}
                            style={{
                                padding: '15px 40px',
                                background: 'linear-gradient(to bottom, #aa0000, #550000)',
                                border: '3px solid #ffcc00', // Gold border
                                color: '#ffcc00', fontWeight: 'bold', fontSize: '1.1rem',
                                cursor: 'pointer',
                                borderRadius: '8px',
                                animation: 'pulseButton 2s infinite', // Pulse effect
                                boxShadow: '0 0 15px rgba(255, 204, 0, 0.5)', // Initial glow
                                textShadow: '0 2px 4px rgba(0,0,0,0.8)'
                            }}
                        >
                            現実世界に転生する
                        </button>
                    )}
                </div>

                {/* Bottom Row Button */}
                {!isZukanMode && (
                    <button
                        onClick={handleDownloadImage}
                        className="rpg-button"
                        style={{
                            padding: '10px 30px', borderRadius: '4px',
                            background: 'linear-gradient(to bottom, #d4af37, #aaaa00)', // Gold-ish
                            border: '2px solid #fff',
                            color: '#fff', cursor: 'pointer', fontSize: '1rem',
                            fontWeight: 'bold', textShadow: '1px 1px 2px #000',
                            display: 'flex', alignItems: 'center', gap: '8px'
                        }}
                    >
                        <span>📷</span> カードを作成
                    </button>
                )}
            </div>

            {/* Hidden ShareCard for Capture 
                NOTE: html2canvas requires the element to be in the DOM and not "display: none".
                We use fixed positioning off-screen but valid dimensions.
            */}
            <div style={{
                position: 'fixed',
                top: 0,
                left: '-10000px', // Far off-screen
                width: '630px',   // Explicit width to match card
                height: '880px',  // Explicit height
                overflow: 'hidden',
                zIndex: -9999
            }}>
                <ShareCard ref={shareCardRef} job={job} isRare={isRare} />
            </div>
        </div>
    );
};
