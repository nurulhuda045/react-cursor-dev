import React from 'react';

const FormCheckbox = ({ label, name, register, error }) => {
  return (
    <div className="form-field">
      <div className="checkbox-group">
        <input
          className="input-checkbox"
          type="checkbox"
          // style={{width: 'auto', marginBottom: '0.5rem'}}
          id={name}
          {...register(name)}
          aria-invalid={error ? 'true' : 'false'}
        />
        <label htmlFor={name}>{label}</label>
      </div>
      {error && <span className="error-message">{error.message}</span>}
    </div>
  );
};

export default FormCheckbox; 