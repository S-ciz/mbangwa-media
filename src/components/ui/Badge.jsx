const variants = {
  primary: 'bg-primary-50 text-primary-600',
  secondary: 'bg-neutral-100 text-neutral-600',
  success: 'bg-green-50 text-green-600',
  dark: 'bg-neutral-800 text-neutral-300',
};

export const Badge = ({ children, variant = 'primary', className = '' }) => (
  <span
    className={`
      inline-block px-3 py-1 text-xs font-semibold rounded-full
      ${variants[variant]}
      ${className}
    `}
  >
    {children}
  </span>
);

export default Badge;
