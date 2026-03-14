import React, { useState, FormEvent } from 'react';
import { AlertCircle, CheckCircle, Loader } from 'lucide-react';

interface FormProps {
  children: React.ReactNode;
  onSubmit: (data: any) => Promise<void> | void;
  className?: string;
  title?: string;
  description?: string;
  submitLabel?: string;
  cancelLabel?: string;
  onCancel?: () => void;
  showReset?: boolean;
  resetLabel?: string;
  isLoading?: boolean;
  successMessage?: string;
  errorMessage?: string;
  layout?: 'vertical' | 'horizontal' | 'inline';
}

/**
 * Form - Complete form wrapper with NovaNews branding
 */
export const Form = ({
  children,
  onSubmit,
  className = '',
  title,
  description,
  submitLabel = 'Submit',
  cancelLabel = 'Cancel',
  onCancel,
  showReset = false,
  resetLabel = 'Reset',
  isLoading = false,
  successMessage,
  errorMessage,
  layout = 'vertical',
}: FormProps) => {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState<string>('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState('submitting');
    setMessage('');

    try {
      const formData = new FormData(e.currentTarget);
      const data = Object.fromEntries(formData.entries());
      await onSubmit(data);
      setFormState('success');
      setMessage(successMessage || 'Form submitted successfully!');
    } catch (error) {
      setFormState('error');
      setMessage(errorMessage || 'An error occurred. Please try again.');
    }
  };

  const handleReset = () => {
    setFormState('idle');
    setMessage('');
  };

  const isSubmitting = isLoading || formState === 'submitting';

  return (
    <form
      onSubmit={handleSubmit}
      onReset={handleReset}
      className={`${layout === 'horizontal' ? 'space-y-4' : layout === 'inline' ? 'flex items-end gap-4' : 'space-y-6'} ${className}`}
    >
      {/* Form Header */}
      {(title || description) && (
        <div className="mb-6">
          {title && (
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              {title}
            </h2>
          )}
          {description && (
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {description}
            </p>
          )}
        </div>
      )}

      {/* Form Fields */}
      <div className={layout === 'inline' ? 'flex-1 flex gap-4' : 'space-y-6'}>
        {children}
      </div>

      {/* Status Messages */}
      {message && (
        <div
          className={`p-4 rounded-lg flex items-center gap-3 ${
            formState === 'success'
              ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-900 dark:text-green-100'
              : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-900 dark:text-red-100'
          }`}
        >
          {formState === 'success' ? (
            <CheckCircle size={20} className="text-green-600 dark:text-green-400" />
          ) : (
            <AlertCircle size={20} className="text-red-600 dark:text-red-400" />
          )}
          <p className="text-sm font-medium">{message}</p>
        </div>
      )}

      {/* Form Actions */}
      <div className="flex items-center gap-3 pt-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className={`px-6 py-3 bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white font-bold rounded-lg hover:shadow-md transition-shadow flex items-center gap-2 ${
            isSubmitting ? 'opacity-60 cursor-not-allowed' : ''
          }`}
        >
          {isSubmitting && <Loader size={18} className="animate-spin" />}
          {submitLabel}
        </button>

        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="px-6 py-3 border border-gray-300 dark:border-border text-gray-700 dark:text-gray-300 font-medium rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
          >
            {cancelLabel}
          </button>
        )}

        {showReset && (
          <button
            type="reset"
            disabled={isSubmitting}
            className="px-6 py-3 text-gray-600 dark:text-gray-400 font-medium hover:text-gray-900 dark:hover:text-gray-200 transition-colors"
          >
            {resetLabel}
          </button>
        )}
      </div>
    </form>
  );
};

/**
 * FormSection - Form section with title
 */
export const FormSection = ({
  title,
  description,
  children,
  required,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
  required?: boolean;
}) => {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-bold text-gray-900 dark:text-white">
          {title}
          {required && <span className="text-[#D3000D] dark:text-[#D70025] ml-1">*</span>}
        </h3>
        {description && (
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            {description}
          </p>
        )}
      </div>
      <div className="space-y-4">{children}</div>
    </div>
  );
};

/**
 * FormGroup - Grouped form fields
 */
export const FormGroup = ({
  children,
  columns = 1,
  gap = 4,
}: {
  children: React.ReactNode;
  columns?: 1 | 2 | 3 | 4;
  gap?: 2 | 3 | 4 | 6;
}) => {
  const gridCols = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-4',
  };

  const gaps = {
    2: 'gap-2',
    3: 'gap-3',
    4: 'gap-4',
    6: 'gap-6',
  };

  return (
    <div className={`grid ${gridCols[columns]} ${gaps[gap]}`}>
      {children}
    </div>
  );
};

/**
 * FormCard - Form inside a card
 */
export const FormCard = ({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={`bg-white dark:bg-card border border-gray-200 dark:border-border rounded-lg p-6 shadow-sm ${className}`}>
      {children}
    </div>
  );
};

/**
 * StepForm - Multi-step form wizard
 */
export const StepForm = ({
  steps,
  onComplete,
  onCancel,
}: {
  steps: Array<{
    title: string;
    description?: string;
    content: React.ReactNode;
  }>;
  onComplete: (data: any) => Promise<void> | void;
  onCancel?: () => void;
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<any>({});

  const handleNext = (stepData: any) => {
    setFormData({ ...formData, ...stepData });
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete({ ...formData, ...stepData });
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const currentStepData = steps[currentStep];
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === steps.length - 1;

  return (
    <div>
      {/* Step Indicator */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <React.Fragment key={index}>
              <div className="flex flex-col items-center flex-1">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                    index < currentStep
                      ? 'bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white'
                      : index === currentStep
                      ? 'bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white ring-4 ring-[#D3000D]/20 dark:ring-[#D70025]/20'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                  }`}
                >
                  {index < currentStep ? '✓' : index + 1}
                </div>
                <p
                  className={`text-xs mt-2 text-center ${
                    index <= currentStep
                      ? 'text-gray-900 dark:text-white font-medium'
                      : 'text-gray-500 dark:text-gray-400'
                  }`}
                >
                  {step.title}
                </p>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`h-0.5 flex-1 mx-2 transition-all ${
                    index < currentStep
                      ? 'bg-gradient-to-r from-[#D3000D] to-[#D70025]'
                      : 'bg-gray-200 dark:bg-gray-700'
                  }`}
                />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <FormCard>
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            {currentStepData.title}
          </h2>
          {currentStepData.description && (
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {currentStepData.description}
            </p>
          )}
        </div>

        <Form
          onSubmit={handleNext}
          submitLabel={isLastStep ? 'Complete' : 'Next'}
          cancelLabel="Back"
          onCancel={isFirstStep ? onCancel : handleBack}
        >
          {currentStepData.content}
        </Form>
      </FormCard>
    </div>
  );
};

/**
 * FormValidation - Client-side validation helper
 */
export const useFormValidation = (initialValues: any, validationRules: any) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<any>({});
  const [touched, setTouched] = useState<any>({});

  const validate = (fieldName?: string) => {
    const newErrors: any = {};

    const fieldsToValidate = fieldName ? [fieldName] : Object.keys(validationRules);

    fieldsToValidate.forEach((field) => {
      const rules = validationRules[field];
      const value = values[field];

      if (rules.required && !value) {
        newErrors[field] = 'This field is required';
      } else if (rules.minLength && value.length < rules.minLength) {
        newErrors[field] = `Minimum ${rules.minLength} characters required`;
      } else if (rules.maxLength && value.length > rules.maxLength) {
        newErrors[field] = `Maximum ${rules.maxLength} characters allowed`;
      } else if (rules.pattern && !rules.pattern.test(value)) {
        newErrors[field] = rules.message || 'Invalid format';
      } else if (rules.custom && !rules.custom(value)) {
        newErrors[field] = rules.message || 'Invalid value';
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field: string, value: any) => {
    setValues({ ...values, [field]: value });
    if (touched[field]) {
      validate(field);
    }
  };

  const handleBlur = (field: string) => {
    setTouched({ ...touched, [field]: true });
    validate(field);
  };

  const handleSubmit = (callback: (values: any) => void) => {
    setTouched(
      Object.keys(validationRules).reduce((acc, field) => ({ ...acc, [field]: true }), {})
    );
    if (validate()) {
      callback(values);
    }
  };

  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    handleSubmit,
  };
};
