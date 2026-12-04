import { Text } from '../atoms/Text';

interface SectionHeaderProps {
  title: string;
  count: number;
}

export const SectionHeader = ({ title, count }: SectionHeaderProps) => (
  <div className="flex items-center justify-between mb-3">
    <Text variant="title">{title}</Text>
    <Text variant="counter">{count}</Text>
  </div>
);