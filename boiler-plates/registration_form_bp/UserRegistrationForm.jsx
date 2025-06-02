import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import './UserRegistrationForm.css';
// import FormTextArea from './components/FormTextArea';
import FormInput from './components/FormInput';
import FormRadio from './components/FormRadio';
import FormCheckbox from './components/FormCheckbox';
import FormSelect from './components/FormSelect';
import FormDatePicker from './components/FormDatePicker';
import FormTextArea from './components/FormTextarea';

const registrationSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
  gender: z.enum(['male', 'female', 'other'], {
    required_error: 'Please select a gender',
  }),
  dateOfBirth: z.string({
    required_error: 'Please select your date of birth',
  }),
  phoneNumber: z.string().min(10, 'Phone number must be at least 10 digits'),
  about: z.string().min(10, 'About must be at least 10 characters'),
  country: z.string().min(1, 'Please select a country'),
  termsAndConditions: z.boolean().refine((val) => val === true, {
    message: 'You must accept the terms and conditions',
  }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

const countries = [
  { value: 'us', label: 'United States' },
  { value: 'uk', label: 'United Kingdom' },
  { value: 'ca', label: 'Canada' },
  { value: 'au', label: 'Australia' },
  // Add more countries as needed
];

const UserRegistrationForm = ({onSuccess}) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    control,
  } = useForm({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      gender: 'male',
      termsAndConditions: false,
    },
  });

  const onSubmit = async (data) => {
    try {
      // Handle form submission
      console.log('Form data:', data);
      onSuccess(data)
      // Add your API call here
    } catch (error) {
      console.error('Form submission error:', error);
    }
  };

  return (
    <div className="registration-form-container">
      <form onSubmit={handleSubmit(onSubmit)} className="registration-form">
        <div className="form-header">
          <h2>Create Account</h2>
          <p>Please fill in your details to register</p>
        </div>

        <div className="form-grid">
          <FormInput
            label="Full Name"
            name="fullName"
            register={register}
            error={errors.fullName}
            placeholder="Enter your full name"
          />

          <FormInput
            label="Email"
            name="email"
            type="email"
            register={register}
            error={errors.email}
            placeholder="Enter your email"
          />

          <FormInput
            label="Password"
            name="password"
            type="password"
            register={register}
            error={errors.password}
            placeholder="Enter your password"
          />

          <FormInput
            label="Confirm Password"
            name="confirmPassword"
            type="password"
            register={register}
            error={errors.confirmPassword}
            placeholder="Confirm your password"
          />

          <FormRadio
            label="Gender"
            name="gender"
            options={[
              { value: 'male', label: 'Male' },
              { value: 'female', label: 'Female' },
              { value: 'other', label: 'Other' },
            ]}
            register={register}
            error={errors.gender}
          />

          <FormDatePicker
            label="Date of Birth"
            name="dateOfBirth"
            control={control}
            error={errors.dateOfBirth}
          />

          <FormInput
            label="Phone Number"
            name="phoneNumber"
            type="tel"
            register={register}
            error={errors.phoneNumber}
            placeholder="Enter your phone number"
          />

          <FormSelect
            label="Country"
            name="country"
            options={countries}
            register={register}
            error={errors.country}
          />
          <div className="form-field--full-width">
            <FormTextArea
              label="About"
              name="about"
              register={register}
              error={errors.about}
              placeholder="Tell us about yourself"
            />

            <FormCheckbox
              label="I agree to the Terms and Conditions"
              name="termsAndConditions"
              register={register}
              error={errors.termsAndConditions}
            />
          </div>
        </div>

        <button
          type="submit"
          className="submit-button"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Creating Account...' : 'Create Account'}
        </button>
      </form>
    </div>
  );
};

export default UserRegistrationForm; 