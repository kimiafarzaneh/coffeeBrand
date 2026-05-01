import { PropsWithChildren } from 'react';
import { cn } from '@/lib/utils';

type SemanticElement = 'div' | 'section' | 'main' | 'article' | 'aside' | 'nav' | 'header' | 'footer' | 'form';

interface ContainerProps extends PropsWithChildren {
  className?: string;
  as?: SemanticElement;
  role?: string;
  fluid?: boolean; // 👈 new prop
}

const Container = ({
  children = null,
  className = '',
  as: Component = 'div',
  role,
  fluid = false, // 👈 default false (normal container)
}: ContainerProps) => {
  if (!children) return null;

  return (
    <Component
      className={cn(
        fluid ? 'w-full' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-16', // 👈 toggle layout
        className
      )}
      role={role}
    >
      {children}
    </Component>
  );
};

export default Container;
