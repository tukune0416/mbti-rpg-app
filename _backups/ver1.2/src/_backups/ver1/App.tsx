import { useState, useEffect } from 'react';
import { ScenarioScreen } from './components/features/ScenarioScreen';
import { StageTransition } from './components/features/StageTransition';
import { ResultCard } from './components/features/ResultCard';
import { questions, calculateResult } from './lib/mbtiCalculator';
import type { Job, Answer, Stats } from './types';
import './styles/global.css';

// Using first stage image as start BG for now, or generic
const BG_START = '/assets/bg_guild_room.png';

type GameState = 'start' | 'transition' | 'scenario' | 'result';

function App() {
  const [gameState, setGameState] = useState<GameState>('start');
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [history, setHistory] = useState<{ effect: Answer['effect'] }[]>([]);
  const [result, setResult] = useState<(Job & { finalStats: Stats }) | null>(null);
  const [stageInfo, setStageInfo] = useState({ stage: 1, title: 'Town' });

  // Determine if we need to show transition before this question
  const checkTransition = (index: number) => {
    const q = questions[index];
    if (index === 0 || (index > 0 && questions[index - 1].stage !== q.stage)) {
      setStageInfo({ stage: q.stage, title: q.stageTitle.split('：')[1] || '' });
      return true;
    }
    return false;
  };

  const handleStart = () => {
    // Check if Q1 needs transition (it does)
    if (checkTransition(0)) {
      setGameState('transition');
    } else {
      setGameState('scenario');
    }
  };

  const activeQuestion = questions[currentQIndex];

  const handleNextStage = () => {
    setGameState('scenario');
  };

  const handleAnswer = (answer: Answer) => {
    const newHistory = [...history, { effect: answer.effect }];
    setHistory(newHistory);

    const nextIndex = currentQIndex + 1;
    if (nextIndex < questions.length) {
      setCurrentQIndex(nextIndex);
      if (checkTransition(nextIndex)) {
        setGameState('transition');
      }
    } else {
      // Finished
      const res = calculateResult(newHistory);
      setResult(res);
      setGameState('result');
    }
  };

  const handleReincarnate = () => {
    // For now, reload or show a "Work in Progress" for Real World Result
    // Spec says: "Real World Result" screen.
    // I will just reset for this iteration or alert.
    if (confirm('現実世界への転生レポートは準備中です。\nタイトルに戻りますか？')) {
      // Reset
      setGameState('start');
      setCurrentQIndex(0);
      setHistory([]);
      setResult(null);
    }
  };

  return (
    <div className="app-root">
      {gameState === 'start' && (
        <div style={{
          height: '100vh', width: '100vw', display: 'flex', flexDirection: 'column',
          justifyContent: 'center', alignItems: 'center', textAlign: 'center',
          backgroundImage: `url(${BG_START})`, backgroundSize: 'cover', color: 'white'
        }}>
          <div style={{ background: 'rgba(0,0,0,0.6)', padding: '40px', border: '4px double white' }}>
            <h1 style={{ fontFamily: 'var(--font-header)', fontSize: '3rem', color: '#ffcc00', marginBottom: '20px' }}>
              MBTI転生診断
            </h1>
            <p style={{ fontSize: '1.2rem', marginBottom: '30px' }}>君のジョブは何だ？</p>
            <button onClick={handleStart}>旅をはじめる</button>
          </div>
        </div>
      )}

      {gameState === 'transition' && (
        <StageTransition
          stage={stageInfo.stage}
          title={stageInfo.title}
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
        <ResultCard job={result} onReincarnate={handleReincarnate} />
      )}
    </div>
  );
}

export default App;
