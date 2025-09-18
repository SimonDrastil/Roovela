import clsx from 'clsx';

export type CardProps = React.HTMLAttributes<HTMLDivElement> & {
  frosted?: boolean;
};

export function Card({ className, frosted = false, ...props }: CardProps) {
  return (
    <div
      className={clsx(
        'rounded-2xl border border-white/30 shadow-glass transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
        frosted ? 'bg-white/55 backdrop-blur-md' : 'bg-[#F6F6F6]',
        className
      )}
      {...props}
    />
  );
}
