import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import SearchFilterBar from '../components/SearchFilterBar';
import ApplicationTable from '../components/ApplicationTable';
import ConfirmDialog from '../components/ConfirmDialog';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';
import ErrorMessage from '../components/ErrorMessage';
import useDebounce from '../hooks/useDebounce';
import { fetchApplications, deleteApplication, getErrorMessage } from '../services/api';

const initialFilters = { search: '', status: '', sort: 'newest' };

export default function Applications() {
  const [filters, setFilters] = useState(initialFilters);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const debouncedSearch = useDebounce(filters.search, 400);
  const hasFilters = Boolean(filters.search || filters.status);

  useEffect(() => {
    let ignore = false;
    async function load() {
      setLoading(true);
      setError('');
      try {
        const data = await fetchApplications({
          search: debouncedSearch,
          status: filters.status,
          sort: filters.sort,
        });
        if (!ignore) setApplications(data);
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
  }, [debouncedSearch, filters.status, filters.sort, reloadKey]);

  const handleConfirmDelete = async () => {
    setDeleting(true);
    try {
      await deleteApplication(toDelete._id);
      toast.success('Application deleted');
      setToDelete(null);
      setReloadKey((k) => k + 1);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setDeleting(false);
    }
  };

  let body;
  if (loading) {
    body = <Loader text='Loading applications...' />;
  } else if (error) {
    body = <ErrorMessage message={error} onRetry={() => setReloadKey((k) => k + 1)} />;
  } else if (applications.length === 0) {
    body = hasFilters ? (
      <EmptyState title='No matching applications' message='Try a different search term or status filter.'>
        <button type='button' className='btn btn-outline' onClick={() => setFilters(initialFilters)}>
          Clear filters
        </button>
      </EmptyState>
    ) : (
      <EmptyState title='No applications yet' message='Start by adding the first job or internship you applied to.'>
        <Link to='/applications/new' className='btn btn-primary'>
          + Add Application
        </Link>
      </EmptyState>
    );
  } else {
    body = <ApplicationTable applications={applications} onDelete={setToDelete} />;
  }

 return (
  <>
    <div className='page-header'>
      <div>
        <h1>Applications</h1>
        <p className='muted'>{loading ? 'Loading...' : `${applications.length} application(s) shown`}</p>
      </div>
    </div>

      <section className='card'>
        <SearchFilterBar
          filters={filters}
          onChange={setFilters}
          onClear={() => setFilters(initialFilters)}
          hasFilters={hasFilters}
        />
        {body}
      </section>

      <ConfirmDialog
        open={Boolean(toDelete)}
        title='Delete application?'
        message={toDelete ? `This will permanently delete your application to ${toDelete.company} (${toDelete.role}).` : ''}
        loading={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setToDelete(null)}
      />
    </>
  );
}