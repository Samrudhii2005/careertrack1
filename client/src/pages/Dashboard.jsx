import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import StatCard from '../components/StatCard';
import ApplicationTable from '../components/ApplicationTable';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';
import ErrorMessage from '../components/ErrorMessage';
import { fetchApplications, fetchStats, getErrorMessage } from '../services/api';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let ignore = false;
    async function load() {
      setLoading(true);
      setError('');
      try {
        const [statsData, recentData] = await Promise.all([
          fetchStats(),
          fetchApplications({ sort: 'newest', limit: 5 }),
        ]);
        if (!ignore) {
          setStats(statsData);
          setRecent(recentData);
        }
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
  }, [reloadKey]);

  if (loading) return <Loader text='Loading dashboard...' />;
  if (error) return <ErrorMessage message={error} onRetry={() => setReloadKey((k) => k + 1)} />;

  return (
    <>
      <div className='page-header'>
        <div>
          <h1>Dashboard</h1>
          <p className='muted'>An overview of your job and internship search.</p>
        </div>
      </div>

      <div className='stats-grid'>
        <StatCard label='Total applications' value={stats.total} variant='total' />
        <StatCard label='Applied' value={stats.applied} variant='applied' />
        <StatCard label='Interview' value={stats.interview} variant='interview' />
        <StatCard label='Selected' value={stats.selected} variant='selected' />
        <StatCard label='Rejected' value={stats.rejected} variant='rejected' />
      </div>

      <section className='card'>
        <div className='section-head'>
          <h2>Recent applications</h2>
          <Link to='/applications' className='btn btn-small btn-outline'>
            View all
          </Link>
        </div>
        {recent.length === 0 ? (
          <EmptyState title='No applications yet' message='Add your first application to start tracking your progress.'>
            <Link to='/applications/new' className='btn btn-primary'>
              + Add Application
            </Link>
          </EmptyState>
        ) : (
          <ApplicationTable applications={recent} />
        )}
      </section>
    </>
  );
}