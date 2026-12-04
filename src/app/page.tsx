import { WorkoutTemplate } from '@/components/templates/WorkoutTemplate';
import { ExerciseList } from '@/components/organisms/ExerciseList';
import { Exercise } from '@/types/exercise';

const EXERCISES_DATA: Exercise[] = [
  {
    id: '1',
    title: 'Puxada frontal',
    setsAndReps: '3 séries x 12 repetições',
    imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=200&q=80',
  },
  {
    id: '2',
    title: 'Remada curvada',
    setsAndReps: '3 séries x 12 repetições',
    imageUrl: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=200&q=80',
  },
  {
    id: '3',
    title: 'Remada unilateral',
    setsAndReps: '3 séries x 12 repetições',
    imageUrl: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=200&q=80',
  },
  {
    id: '4',
    title: 'Levantamento terra',
    setsAndReps: '3 séries x 12 repetições',
    imageUrl: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=200&q=80',
  },
];

export default function ExercisesPage() {
  return (
    <WorkoutTemplate>
      <ExerciseList title="Exercícios" exercises={EXERCISES_DATA} />
    </WorkoutTemplate>
  );
}