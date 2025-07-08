interface TitleProps {
  children: React.ReactNode;
  className?: string;
}

export const Title24 = ({ children, className }: TitleProps) => {
  return (
    <p className={` ${className} text-2xl font-semibold text-[#1F1F1F]  `}>
      {children}
    </p>
  );
};
