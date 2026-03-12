const Button = ({
  children,
  type = 'button',
  variant = 'primary',
  disabled = false,
  ...props
}) => (
  <button
    type={type}
    className={`btn btn--${variant}`}
    disabled={disabled}
    {...props}
  >
    {children}
  </button>
);

export default Button;
