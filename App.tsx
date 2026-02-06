import React, { useState } from 'react';
import Intro from './components/Intro';
import Quiz from './components/Quiz';
import Result from './components/Result';
import { AnimalType, AnimalProfile, UserAnswers, Scores } from './types';
import { ANIMALS, QUESTIONS } from './constants';

type Stage = 'intro' | 'quiz' | 'result';

const App: React.FC = () => {
  const [stage, setStage] = useState<Stage>('intro');
  const [resultAnimal, setResultAnimal] = useState<AnimalProfile | null>(null);

  const startQuiz = () => {
    setStage('quiz');
  };

  const calculateResult = (answers: UserAnswers) => {
    const scores: Scores = {
      [AnimalType.Rabbit]: 0,
      [AnimalType.Maggot]: 0,
      [AnimalType.Wolf]: 0,
      [AnimalType.Cat]: 0,
      [AnimalType.Eagle]: 0,
      [AnimalType.Whale]: 0,
      [AnimalType.Deer]: 0,
      [AnimalType.Snake]: 0,
      [AnimalType.Owl]: 0,
      [AnimalType.Lion]: 0,
      [AnimalType.Butterfly]: 0,
      [AnimalType.Fox]: 0,
      [AnimalType.Turtle]: 0,
      [AnimalType.Swan]: 0,
      [AnimalType.Jellyfish]: 0,
      [AnimalType.Spider]: 0,
    };

    // Iterate through all questions.
    // Score based on the selected option's value.
    QUESTIONS.forEach(q => {
      const selectedScore = answers[q.id];
      if (typeof selectedScore === 'number') {
        scores[q.targetAnimal] += selectedScore;
      }
    });

    // Argmax logic
    let maxScore = -1;
    let maxAnimal: AnimalType = AnimalType.Rabbit; // Default
    
    // Check for ties or random selection if score is 0, but usually simple max works
    (Object.keys(scores) as AnimalType[]).forEach(animal => {
      if (scores[animal] > maxScore) {
        maxScore = scores[animal];
        maxAnimal = animal;
      }
    });

    setResultAnimal(ANIMALS[maxAnimal]);
    setStage('result');
  };

  const restart = () => {
    setResultAnimal(null);
    setStage('intro');
  };

  return (
    <div className="font-sans text-gray-900 antialiased">
      {stage === 'intro' && <Intro onStart={startQuiz} />}
      {stage === 'quiz' && <Quiz onComplete={calculateResult} />}
      {stage === 'result' && resultAnimal && <Result result={resultAnimal} onRestart={restart} />}
    </div>
  );
};

export default App;