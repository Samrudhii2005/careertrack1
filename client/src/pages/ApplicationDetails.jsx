import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import StatusBadge from '../components/StatusBadge';
import ConfirmDialog from '../components/ConfirmDialog';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import { fetchApplication, updateApplication, deleteApplication, getErrorMessage } from '../services/api';
import { STATUSES } from '../utils/constants';
import { formatDate } from '../utils/format';

function DetailItem({ label, children }) {
  return (
    <div className='detail-item'>
      <span className='detail-label'>{label}</span>
      <span className='detail-value'>{children}</span>
    </div>
  );
}

export default function ApplicationDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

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
  }, [id, reloadKey]);

  const handleStatusChange = async (event) => {
    const status = event.target.value;
    setUpdatingStatus(true);
    try {
      const updated = await updateApplication(id, { ...application, status });
      setApplication(updated);
      toast.success(`Status updated to ${status}`);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteApplication(id);
      toast.success('Application deleted');
      navigate('/applications');
    } catch (err) {
      toast.error(getErrorMessage(err));
      setDeleting(false);
      setConfirmOpen(false);
    }
  };

  if (loading) return <Loader text='Loading application...' />;
  if (error) return <ErrorMessage message={error} onRetry={() => setReloadKey((k) => k + 1)} />;

  return (
    <>
      <div className='page-header'>
        <div>
          <h1>{application.company}</h1>
          <p className='muted'>{application.role}</p>
        </div>
        <div className='header-actions'>
          <Link to='/applications' className='btn btn-outline'>
            Back
          </Link>
          <Link to={`/applications/${id}/edit`} className='btn btn-primary'>
            Edit
          </Link>
          <button type='button' className='btn btn-danger' onClick={() => setConfirmOpen(true)}>
            Delete
          </button>
        </div>
      </div>

      <section className='card'>
        <div className='status-row'>
          <div>
            <span className='detail-label'>Current status</span>
            <div>
              <StatusBadge status={application.status} />
            </div>
          </div>
          <label className='status-update'>
            <span className='detail-label'>Update status</span>
            <select className='input' value={application.status} onChange={handleStatusChange} disabled={updatingStatus}>
              {STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className='details-grid'>
          <DetailItem label='Application type'>{application.jobType}</DetailItem>
          <DetailItem label='Location'>{application.location}</DetailItem>
          <DetailItem label='Application date'>{formatDate(application.applicationDate)}</DetailItem>
          <DetailItem label='Interview date'>{formatDate(application.interviewDate)}</DetailItem>
          <DetailItem label='Salary / stipend'>{application.salary || '—'}</DetailItem>
          <DetailItem label='Job posting'>
            <a href={application.jobUrl} target='_blank' rel='noopener noreferrer' className='link'>
              Open job posting ↗
            </a>
          </DetailItem>
        </div>

        <div className='detail-item'>
          <span className='detail-label'>Notes</span>
          <p className='notes-box'>{application.notes || 'No notes added.'}</p>
        </div>
      </section>

      <ConfirmDialog
        open={confirmOpen}
        title='Delete application?'
        message={`This will permanently delete your application to ${application.company}.`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </>
  );
}