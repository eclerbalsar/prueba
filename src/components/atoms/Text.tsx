interface TextProps {
  children: React.ReactNode;
  variant?: 'title' | 'cardTitle' | 'subtitle' | 'counter';
  className?: string;
}

export const Text = ({ children, variant = 'subtitle', className = '' }: TextProps) => {
  const styles = {
    title: 'text-base font-semibold text-zinc-200',
    cardTitle: 'text-base font-bold text-white leading-tight',
    subtitle: 'text-sm text-zinc-400 mt-1',
    counter: 'text-sm font-medium text-zinc-400',
  };

  return <span className={`block ${styles[variant]} ${className}`}>{children}</span>;
};