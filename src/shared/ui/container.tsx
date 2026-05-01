type Props = { children: React.ReactNode; className?: string };

export const Container = ({ children, className }: Props) => {
  return (
    <div
      className={`max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 ${className ?? ""}`}
    >
      {children}
    </div>
  );
};
