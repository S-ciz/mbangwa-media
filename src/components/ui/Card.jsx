import { useScrollAnimation } from '../../hooks/useScrollAnimation';

export const Card = ({
  children,
  className = '',
  variant = 'light',
  hover = true,
  animate = true,
  delay = 0,
}) => {
  const [ref, isVisible] = useScrollAnimation();

  const baseStyles = variant === 'dark'
    ? 'bg-neutral-900 border border-neutral-800'
    : 'bg-white shadow-xl shadow-neutral-200/50';

  const hoverStyles = hover
    ? variant === 'dark'
      ? 'hover:border-neutral-700 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary-500/10'
      : 'hover:-translate-y-2 hover:shadow-2xl'
    : '';

  const animationStyles = animate && isVisible
    ? 'opacity-100 translate-y-0'
    : animate
    ? 'opacity-0 translate-y-8'
    : '';

  return (
    <div
      ref={ref}
      className={`
        rounded-2xl overflow-hidden
        transition-all duration-500 ease-out
        ${baseStyles}
        ${hoverStyles}
        ${animationStyles}
        ${className}
      `}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export const CardImage = ({ src, alt, className = '' }) => (
  <div className={`relative overflow-hidden ${className}`}>
    <div className="aspect-video bg-gradient-to-br from-neutral-200 to-neutral-300">
      {src ? (
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-neutral-400/30" />
        </div>
      )}
    </div>
  </div>
);

export const CardContent = ({ children, className = '' }) => (
  <div className={`p-6 ${className}`}>{children}</div>
);

export const CardTitle = ({ children, className = '' }) => (
  <h3 className={`font-display font-bold text-xl text-neutral-900 ${className}`}>
    {children}
  </h3>
);

export const CardDescription = ({ children, className = '' }) => (
  <p className={`text-neutral-600 leading-relaxed ${className}`}>{children}</p>
);

export default Card;
