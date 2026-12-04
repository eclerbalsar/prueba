'use client';

import { Exercise } from '@/types/exercise';
import { SectionHeader } from '../molecules/SectionHeader';
import { ExerciseCard } from '../molecules/ExerciseCard';

interface ExerciseListProps {
  title: string;
  exercises: Exercise[];
}

export const ExerciseList = ({ title, exercises }: ExerciseListProps) => {
  const handleSelectExercise = (id: string) => {
    console.log('Ejercicio seleccionado:', id);
  };

  return (
    <section className="w-full max-w-md mx-auto">
      <SectionHeader title={title} count={exercises.length} />
      <div className="flex flex-col gap-3">
        {exercises.map((exercise) => (
          <ExerciseCard
            key={exercise.id}
            exercise={exercise}
            onClick={handleSelectExercise}
          />
        ))}
      </div>
    </section>
  );
};