import { Link } from 'react-router-dom';

const variants = {
  primary: 'bg-primary-500 text-white hover:bg-primary-600 hover:shadow-lg hover:shadow-primary-500/30',
  secondary: 'bg-white text-neutral-900 hover:bg-neutral-100 hover:shadow-lg',
  outline: 'border-2 border-white/30 text-white hover:bg-white hover:text-neutral-900',
  ghost: 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100',
  dark: 'bg-neutral-900 text-white hover:bg-neutral-800 hover:shadow-lg',
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
};

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  href,
  to,
  className = '',
  icon: Icon,
  iconPosition = 'right',
  ...props
}) => {
  const baseStyles = `
    inline-flex items-center justify-center gap-2 font-semibold rounded-full
    transition-all duration-300 ease-out
    hover:-translate-y-0.5 active:translate-y-0
    focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
    disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0
  `;

  const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  const content = (
    <>
      {Icon && iconPosition === 'left' && <Icon className="w-4 h-4" />}
      {children}
      {Icon && iconPosition === 'right' && <Icon className="w-4 h-4" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {content}
    </button>
  );
};

export default Button;
