import React from 'react';

const FormSelect = ({ label, name, options, register, error }) => {
  return (
    <div className="form-field">
      <label htmlFor={name}>{label}</label>
      <select
        id={name}
        {...register(name)}
        aria-invalid={error ? 'true' : 'false'}
      >
        <option value="">Select {label}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <span className="error-message">{error.message}</span>}
    </div>
  );
};

export default FormSelect; 