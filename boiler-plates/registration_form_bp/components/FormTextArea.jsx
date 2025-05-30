
const FormTextArea = ({
  label,
  name,
  register,
  error,
  placeholder,
  rows = 4,
  ...props
}) => {
  return (
    <div className="form-field">
      <label htmlFor={name}>{label}</label>
      <textarea
        id={name}
        rows={rows}
        {...register(name)}
        placeholder={placeholder}
        aria-invalid={error ? 'true' : 'false'}
        {...props}
      />
      {error && <span className="error-message">{error.message}</span>}
    </div>
  );
};

export default FormTextArea; 