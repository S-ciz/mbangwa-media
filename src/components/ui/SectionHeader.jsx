import { useScrollAnimation } from '../../hooks/useScrollAnimation';

export const SectionHeader = ({
  label,
  title,
  description,
  align = 'center',
  dark = false,
}) => {
  const [ref, isVisible] = useScrollAnimation();

  const alignClasses = {
    center: 'text-center mx-auto',
    left: 'text-left',
    right: 'text-right ml-auto',
  };

  return (
    <div
      ref={ref}
      className={`
        max-w-3xl mb-16
        ${alignClasses[align]}
        transition-all duration-700 ease-out
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
      `}
    >
      {label && (
        <span className="inline-block px-4 py-1.5 mb-4 text-sm font-semibold text-primary-500 bg-primary-50 rounded-full">
          {label}
        </span>
      )}
      <h2
        className={`
          font-display font-bold text-4xl md:text-5xl leading-tight mb-4
          ${dark ? 'text-white' : 'text-neutral-900'}
        `}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`
            text-lg leading-relaxed
            ${dark ? 'text-neutral-400' : 'text-neutral-600'}
          `}
        >
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
