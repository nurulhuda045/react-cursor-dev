import React from 'react';

const FormInput = ({
  label,
  name,
  type = 'text',
  register,
  error,
  placeholder,
  ...props
}) => {
  return (
    <div className="form-field">
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        type={type}
        {...register(name)}
        placeholder={placeholder}
        aria-invalid={error ? 'true' : 'false'}
        {...props}
      />
      {error && <span className="error-message">{error.message}</span>}
    </div>
  );
};

export default FormInput; 