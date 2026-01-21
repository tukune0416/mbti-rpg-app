import { useState } from 'react';
import { TitleScreen } from './components/features/TitleScreen';
import { ScenarioScreen } from './components/features/ScenarioScreen';
import { StageTransition } from './components/features/StageTransition';
import { ResultCard } from './components/features/ResultCard';
import { ThankYouScreen } from './components/features/ThankYouScreen'; // Import
import { LoadingScreen } from './components/features/LoadingScreen';
import { useBGM } from './hooks/useBGM';
import { useSE } from './hooks/useSE'; // Import
import { questions, calculateResult, getTransitionNarrative, jobs } from './lib/mbtiCalculator';
import type { Job, Answer, Stats, MBTICode } from './types';
import { JobDictionary } from './components/features/JobDictionary';
import { VolumeControl } from './components/ui/VolumeControl'; // Import
import './styles/global.css';


type GameState = 'start' | 'transition' | 'scenario' | 'loading' | 'result' | 'zukan' | 'zukan-detail' | 'thank_you'; // Add thank_you

function App() {
  const [gameState, setGameState] = useState<GameState>('start');
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [history, setHistory] = useState<{ effect: Answer['effect'] }[]>([]);

  const [result, setResult] = useState<(Job & { finalStats: Stats, baseStats: Stats, bonusStats: Stats }) | null>(null);
  const [volume, setVolume] = useState(0.2); // Global Volume State (Lower default)

  // Zukan State
  const [selectedZukanJob, setSelectedZukanJob] = useState<(Job & { finalStats: Stats, baseStats: Stats, bonusStats: Stats }) | null>(null);

  const [stageInfo, setStageInfo] = useState({ stage: 1, title: 'Town', narrative: '' });

  // Audio Hooks
  const { playSelect } = useSE();

  // BGM Logic
  let currentBGM: 'op' | 'stage1' | 'stage2' | 'stage3' | 'stage4' | 'result' | 'none' = 'none';
  if (gameState === 'start' || gameState === 'zukan' || gameState === 'zukan-detail' || gameState === 'thank_you') currentBGM = 'op';
  else if (gameState === 'result') currentBGM = 'result';
  else if (gameState === 'transition' || gameState === 'scenario') {
    // Determine based on activeQuestion stage
    const s = questions[currentQIndex]?.stage || 1;
    if (s === 1) currentBGM = 'stage1';
    else if (s === 2) currentBGM = 'stage2';
    else if (s === 3) currentBGM = 'stage3';
    else if (s === 4) currentBGM = 'stage4';
  }

  useBGM(currentBGM, volume);

  // Determine if we need to show transition before this question
  const checkTransition = (index: number) => {
    const q = questions[index];
    if (index === 0 || (index > 0 && questions[index - 1].stage !== q.stage)) {
      const narrative = getTransitionNarrative(q.stage);
      setStageInfo({
        stage: q.stage,
        title: q.stageTitle.split('：')[1] || '',
        narrative
      });
      return true;
    }
    return false;
  };

  const handleStart = () => {
    playSelect();
    // Check if Q1 needs transition (it does)
    if (checkTransition(0)) {
      setGameState('transition');
    } else {
      setGameState('scenario');
    }
  };

  const activeQuestion = questions[currentQIndex];

  const handleNextStage = () => {
    // playSelect(); // Optional on transition click
    setGameState('scenario');
  };

  const handleAnswer = (answer: Answer) => {
    playSelect();
    const newHistory = [...history, { effect: answer.effect }];
    setHistory(newHistory);

    const nextIndex = currentQIndex + 1;
    if (nextIndex < questions.length) {
      setCurrentQIndex(nextIndex);
      if (checkTransition(nextIndex)) {
        setGameState('transition');
      }
    } else {
      // Show loading screen before result
      setGameState('loading');
      setTimeout(() => {
        const res = calculateResult(newHistory);
        setResult(res);
        setGameState('result');
      }, 3000); // 3 seconds delay
    }
  };

  const resetGame = () => {
    playSelect();
    setGameState('thank_you'); // Go to Thank You first
  };

  const handleRealReset = () => {
    playSelect();
    setGameState('start');
    setCurrentQIndex(0);
    setHistory([]);
    setResult(null);
    setStageInfo({ stage: 1, title: 'Town', narrative: '' });
  };

  // Zukan Logic
  const handleOpenZukan = () => {
    playSelect();
    setGameState('zukan');
  };

  const handleSelectZukanJob = (code: MBTICode) => {
    playSelect();
    const jobData = jobs[code];
    const zeroBonus: Stats = { STR: 0, INT: 0, DEX: 0, MND: 0, CHA: 0 };

    // For Zukan, "Final" is just "Base" because no bonus
    const zukanJob = {
      ...jobData,
      baseStats: jobData.baseStats,
      bonusStats: zeroBonus,
      finalStats: jobData.baseStats
    };

    setSelectedZukanJob(zukanJob);
    setGameState('zukan-detail');
  };

  const handleCloseZukanDetail = () => {
    playSelect();
    setSelectedZukanJob(null);
    setGameState('zukan');
  };

  return (
    <div className="app-root">
      {gameState === 'start' && (
        <TitleScreen onStart={handleStart} onOpenZukan={handleOpenZukan} />
      )}

      {gameState === 'zukan' && (
        <JobDictionary
          onSelectJob={handleSelectZukanJob}
          onClose={() => { playSelect(); setGameState('start'); }}
        />
      )}

      {gameState === 'zukan-detail' && selectedZukanJob && (
        <ResultCard
          job={selectedZukanJob}
          onReturnTitle={handleCloseZukanDetail}
          isZukanMode={true}
        />
      )}

      {gameState === 'loading' && <LoadingScreen />}

      {gameState === 'transition' && (
        <StageTransition
          stage={stageInfo.stage}
          title={stageInfo.title}
          narrative={stageInfo.narrative}
          onNext={handleNextStage}
        />
      )}

      {gameState === 'scenario' && (
        <ScenarioScreen
          question={activeQuestion}
          currentQIndex={currentQIndex}
          totalQuestions={questions.length}
          onAnswer={handleAnswer}
        />
      )}

      {gameState === 'result' && result && (
        <ResultCard job={result} onReturnTitle={resetGame} />
      )}

      {gameState === 'thank_you' && result && (
        <ThankYouScreen onReturnToTitle={handleRealReset} />
      )}
      {/* Persistent Volume Control */}
      <VolumeControl volume={volume} onVolumeChange={setVolume} />
    </div>
  );
}

export default App;
