import React from 'react';
import { Controller } from 'react-hook-form';

const FormDatePicker = ({ label, name, control, error }) => {
  return (
    <div className="form-field">
      <label htmlFor={name}>{label}</label>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <input
            {...field}
            type="date"
            id={name}
            className="form-field"
            aria-invalid={error ? 'true' : 'false'}
          />
        )}
      />
      {error && <span className="error-message">{error.message}</span>}
    </div>
  );
};

export default FormDatePicker; 