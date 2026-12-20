import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { STATUSES, JOB_TYPES } from '../utils/constants';
import { getErrorMessage, getFieldErrors } from '../services/api';

const buildEmptyForm = () => ({
  company: '',
  role: '',
  jobType: 'Internship',
  location: '',
  applicationDate: new Date().toISOString().slice(0, 10),
  jobUrl: '',
  status: 'Applied',
  interviewDate: '',
  salary: '',
  notes: '',
});

const isValidUrl = (value) => {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch (error) {
    return false;
  }
};

const validate = (values) => {
  const errors = {};
  if (!values.company.trim()) errors.company = 'Company name is required';
  else if (values.company.trim().length > 100) errors.company = 'Company name must be at most 100 characters';

  if (!values.role.trim()) errors.role = 'Job role is required';
  else if (values.role.trim().length > 100) errors.role = 'Job role must be at most 100 characters';

  if (!values.location.trim()) errors.location = 'Location is required';
  else if (values.location.trim().length > 100) errors.location = 'Location must be at most 100 characters';

  if (!values.applicationDate) errors.applicationDate = 'Application date is required';

  if (!values.jobUrl.trim()) errors.jobUrl = 'Job posting URL is required';
  else if (!isValidUrl(values.jobUrl.trim())) errors.jobUrl = 'Enter a valid URL starting with http:// or https://';

  if (values.salary.length > 50) errors.salary = 'Salary must be at most 50 characters';
  if (values.notes.length > 1000) errors.notes = 'Notes must be at most 1000 characters';
  return errors;
};

function Field({ label, error, required, children }) {
  return (
    <label className='field'>
      <span className='field-label'>
        {label}
        {required && <span className='required'> *</span>}
      </span>
      {children}
      {error && <span className='field-error'>{error}</span>}
    </label>
  );
}

export default function ApplicationForm({ initialValues, onSubmit, submitLabel = 'Save', cancelTo = '/applications' }) {
  const [values, setValues] = useState(initialValues || buildEmptyForm());
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      toast.error('Please fix the highlighted fields.');
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit(values);
    } catch (error) {
      setErrors(getFieldErrors(error));
      toast.error(getErrorMessage(error));
      setSubmitting(false);
    }
  };

  return (
    <form className='card form-card' onSubmit={handleSubmit} noValidate>
      <div className='form-grid'>
        <Field label='Company name' required error={errors.company}>
          <input className='input' name='company' value={values.company} onChange={handleChange} placeholder='e.g. Google' />
        </Field>
        <Field label='Job role / position' required error={errors.role}>
          <input className='input' name='role' value={values.role} onChange={handleChange} placeholder='e.g. Software Engineering Intern' />
        </Field>
        <Field label='Application type' required error={errors.jobType}>
          <select className='input' name='jobType' value={values.jobType} onChange={handleChange}>
            {JOB_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </Field>
        <Field label='Location' required error={errors.location}>
          <input className='input' name='location' value={values.location} onChange={handleChange} placeholder='e.g. Pune / Remote' />
        </Field>
        <Field label='Application date' required error={errors.applicationDate}>
          <input className='input' type='date' name='applicationDate' value={values.applicationDate} onChange={handleChange} />
        </Field>
        <Field label='Status' required error={errors.status}>
          <select className='input' name='status' value={values.status} onChange={handleChange}>
            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </Field>
        <Field label='Job posting URL' required error={errors.jobUrl}>
          <input className='input' name='jobUrl' value={values.jobUrl} onChange={handleChange} placeholder='https://company.com/careers/job-id' />
        </Field>
        <Field label='Interview date (optional)' error={errors.interviewDate}>
          <input className='input' type='date' name='interviewDate' value={values.interviewDate} onChange={handleChange} />
        </Field>
        <Field label='Salary / stipend (optional)' error={errors.salary}>
          <input className='input' name='salary' value={values.salary} onChange={handleChange} placeholder='e.g. INR 30,000 / month' />
        </Field>
      </div>
      <Field label='Notes / description (optional)' error={errors.notes}>
        <textarea className='input' name='notes' rows='4' value={values.notes} onChange={handleChange} placeholder='Referral, requirements, contacts...' />
      </Field>
      <div className='form-actions'>
        <Link to={cancelTo} className='btn btn-outline'>
          Cancel
        </Link>
        <button type='submit' className='btn btn-primary' disabled={submitting}>
          {submitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
}