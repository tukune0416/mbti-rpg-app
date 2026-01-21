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

export interface JobCompatibility {
  code: MBTICode;
  relationText: string;
}

export interface Job {
  code: MBTICode;
  title: string;
  description: string;
  image: string;
  baseStats: Stats;
  playStyle: string[];
  // New Fields 1.1
  detailedDescription: string;
  goodMatch: JobCompatibility;
  badMatch: JobCompatibility;
  // New Fields 1.2
  realWorld: {
    title: string;
    description: string;
    /** User requested "several items" for description */
    traits: string[];
    strengths: string[];
    workStyle: string;
    /** User requested "how they help each other" */
    compatibilityAdvice: string;
  };
}

export type Dimension = 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';

export interface AnswerEffect {
  type: 'MBTI' | 'STAT';
  dimension?: Dimension;
  stats?: Partial<Stats>;
  value?: number;
}

export interface Answer {
  label: string;
  text: string;
  effect: AnswerEffect;
}

export interface Question {
  id: number;
  stage: 1 | 2 | 3 | 4;
  stageTitle: string;
  sceneTitle: string;
  narrative: string;
  realWorldContext: string;
  questionText: string;
  sceneImage: string;
  options: Answer[];
}
