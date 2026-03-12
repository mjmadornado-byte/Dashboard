const Input = ({
  type = 'text',
  placeholder = '',
  value,
  onChange,
  error = false,
  id,
  label,
  ...props
}) => (
  <div className="input-group">
    {label && <label htmlFor={id}>{label}</label>}
    <input
      id={id}
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={`input ${error ? 'input--error' : ''}`}
      {...props}
    />
  </div>
);

export default Input;
