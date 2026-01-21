export type MBTICode =
  | 'ISTJ' | 'ISFJ' | 'INFJ' | 'INTJ'
  | 'ISTP' | 'ISFP' | 'INFP' | 'INTP'
  | 'ESTP' | 'ESFP' | 'ENFP' | 'ENTP'
  | 'ESTJ' | 'ESFJ' | 'ENFJ' | 'ENTJ';

export type StatType = 'STR' | 'INT' | 'DEX' | 'MND' | 'CHA';

export interface Stats {
  STR: number;
  INT: number;
  DEX: number;
  MND: number;
  CHA: number;
}

export interface Job {
  code: MBTICode;
  title: string; // e.g. "鉄律のガーディアン"
  description: string; // Brief description
  image: string; // Path to asset
  baseStats: Stats; // Initial stats defined in spec
  playStyle: string[]; // 2 bullet points for game style
}

export type Dimension = 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';

export interface AnswerEffect {
  type: 'MBTI' | 'STAT';
  dimension?: Dimension; // For MBTI type questions
  stats?: Partial<Stats>; // For bonus questions (add +0.5)
  value?: number; // Usually 1 for MBTI
}

export interface Answer {
  label: string; // "A", "B", "C", "D"
  text: string;
  effect: AnswerEffect;
}

export interface Question {
  id: number;
  stage: 1 | 2 | 3 | 4;
  stageTitle: string; // e.g. "ステージ3：戦闘"
  sceneTitle: string; // e.g. "ミスからの大ダメージ"
  narrative: string; // The specific situation text
  realWorldContext: string; // "現実でいうと？" text
  questionText: string;
  sceneImage: string; // Path to scene background/image
  options: Answer[];
}
