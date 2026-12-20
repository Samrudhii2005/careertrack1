import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import ApplicationForm from '../components/ApplicationForm';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import { fetchApplication, updateApplication, getErrorMessage } from '../services/api';
import { toInputDate } from '../utils/format';

export default function EditApplication() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;
    async function load() {
      setLoading(true);
      setError('');
      try {
        const data = await fetchApplication(id);
        if (!ignore) setApplication(data);
      } catch (err) {
        if (!ignore) setError(getErrorMessage(err));
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => {
      ignore = true;
    };
  }, [id]);

  const handleUpdate = async (values) => {
    await updateApplication(id, values);
    toast.success('Application updated');
    navigate(`/applications/${id}`);
  };

  if (loading) return <Loader text='Loading application...' />;
  if (error) return <ErrorMessage message={error} />;

  const initialValues = {
    company: application.company,
    role: application.role,
    jobType: application.jobType,
    location: application.location,
    applicationDate: toInputDate(application.applicationDate),
    jobUrl: application.jobUrl,
    status: application.status,
    interviewDate: toInputDate(application.interviewDate),
    salary: application.salary || '',
    notes: application.notes || '',
  };

  return (
    <>
      <div className='page-header'>
        <div>
          <h1>Edit application</h1>
          <p className='muted'>
            {application.company} · {application.role}
          </p>
        </div>
      </div>
      <ApplicationForm
        initialValues={initialValues}
        onSubmit={handleUpdate}
        submitLabel='Save changes'
        cancelTo={`/applications/${id}`}
      />
    </>
  );
}