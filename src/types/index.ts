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

export interface RealWorldProfile {
  title: string;
  description: string;
  /** User requested "several items" for description */
  traits: string[];
  strengths: string[];
  workStyle: string;
  spendingAdvice?: string;
  caution?: string;
  /** User requested "how they help each other" */
  compatibilityAdvice?: string; // New field for detailed compatibility advice
}

export interface RPGProfile {
  passiveSkill: { name: string; description: string };
  weakness: { name: string; description: string };
  equipment: string;
  ultimateSkill: { name: string; description: string };
  adventureStyle: string;
  partyRole: string;
  story: string;
}

export interface Job {
  code: MBTICode;
  title: string;
  description: string;
  image: string;
  baseStats: Stats;
  playStyle: string[];
  detailedDescription: string;
  goodMatch: JobCompatibility;
  badMatch: JobCompatibility;
  realWorld: RealWorldProfile;
  rpgProfile: RPGProfile;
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
