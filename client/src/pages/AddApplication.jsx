import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import ApplicationForm from '../components/ApplicationForm';
import { createApplication } from '../services/api';

export default function AddApplication() {
  const navigate = useNavigate();

  // Errors are thrown on purpose: ApplicationForm catches them and shows them.
  const handleCreate = async (values) => {
    await createApplication(values);
    toast.success('Application added');
    navigate('/applications');
  };

  return (
    <>
      <div className='page-header'>
        <div>
          <h1>Add application</h1>
          <p className='muted'>Record a new job or internship application.</p>
        </div>
      </div>
      <ApplicationForm onSubmit={handleCreate} submitLabel='Add application' />
    </>
  );
}