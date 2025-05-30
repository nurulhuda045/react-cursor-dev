import React from 'react';

const FormRadio = ({ label, name, options, register, error }) => {
  return (
    <div className="form-field">
      <label>{label}</label>
      <div className="radio-group">
        {options.map((option) => (
          <div key={option.value} className="radio-option">
            <input
              type="radio"
              id={`${name}-${option.value}`}
              value={option.value}
              {...register(name)}
            />
            <label htmlFor={`${name}-${option.value}`}>{option.label}</label>
          </div>
        ))}
      </div>
      {error && <span className="error-message">{error.message}</span>}
    </div>
  );
};

export default FormRadio; 