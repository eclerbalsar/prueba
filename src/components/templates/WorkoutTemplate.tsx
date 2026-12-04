interface WorkoutTemplateProps {
  children: React.ReactNode;
}

export const WorkoutTemplate = ({ children }: WorkoutTemplateProps) => (
  <main className="min-h-screen bg-[#121214] text-white flex flex-col justify-center px-4 py-8">
    {children}
  </main>
);