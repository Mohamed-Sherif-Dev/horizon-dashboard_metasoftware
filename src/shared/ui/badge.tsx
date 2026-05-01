type Props = { children: React.ReactNode };

export const Badge = ({ children }: Props) => {
  return (
    <span className="bg-[#e9e3ff] text-[#613dff]  text-3xl sm:text-sm px-4 py-2 rounded-full">
      {children}
    </span>
  );
};



// text-brand-500