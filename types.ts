export enum AnimalType {
  Rabbit = 'rabbit',
  Maggot = 'maggot',
  Wolf = 'wolf',
  Cat = 'cat',
  Eagle = 'eagle',
  Whale = 'whale',
  Deer = 'deer',
  Snake = 'snake',
  Owl = 'owl',
  Lion = 'lion',
  Butterfly = 'butterfly',
  Fox = 'fox',
  Turtle = 'turtle',
  Swan = 'swan',
  Jellyfish = 'jellyfish',
  Spider = 'spider'
}

export interface Option {
  label: string; // 'A', 'B', 'C', 'D'
  text: string;  // The poetic text
  score: number; // Points added to the targetAnimal (2, 1, 0, etc.)
}

export interface Question {
  id: number;
  text: string;  // The scenario
  targetAnimal: AnimalType;
  options: Option[];
}

export interface AnimalProfile {
  id: AnimalType;
  name: string;
  subtitle: string;
  description: string;
  poem: string;
  colors: [string, string]; // Gradient colors
  traits: string[];
}

// Map QuestionID -> Score earned (0, 1, or 2)
export type UserAnswers = Record<number, number>; 

export type Scores = Record<AnimalType, number>;