import { Exercise } from '@/types/exercise';
import { Thumbnail } from '../atoms/Thumbnail';
import { Text } from '../atoms/Text';
import { ChevronIcon } from '../atoms/ChevronIcon';

interface ExerciseCardProps {
  exercise: Exercise;
  onClick?: (id: string) => void;
}

export const ExerciseCard = ({ exercise, onClick }: ExerciseCardProps) => (
  <button
    type="button"
    onClick={() => onClick?.(exercise.id)}
    className="w-full flex items-center justify-between p-2.5 bg-[#29292E] hover:bg-[#323238] transition-colors rounded-lg text-left"
  >
    <div className="flex items-center gap-4">
      <Thumbnail src={exercise.imageUrl} alt={exercise.title} />
      <div>
        <Text variant="cardTitle">{exercise.title}</Text>
        <Text variant="subtitle">{exercise.setsAndReps}</Text>
      </div>
    </div>
    <ChevronIcon />
  </button>
);