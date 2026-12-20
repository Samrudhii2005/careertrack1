import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';
import { formatDate } from '../utils/format';

export default function ApplicationTable({ applications, onDelete }) {
  return (
    <div className='table-wrap'>
      <table className='table'>
        <thead>
          <tr>
            <th>Company</th>
            <th>Role</th>
            <th className='hide-sm'>Type</th>
            <th className='hide-sm'>Location</th>
            <th>Applied on</th>
            <th>Status</th>
            {onDelete && <th className='actions-col'>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {applications.map((app) => (
            <tr key={app._id}>
              <td>
                <Link className='cell-link' to={`/applications/${app._id}`}>
                  {app.company}
                </Link>
              </td>
              <td>{app.role}</td>
              <td className='hide-sm'>{app.jobType}</td>
              <td className='hide-sm'>{app.location}</td>
              <td>{formatDate(app.applicationDate)}</td>
              <td>
                <StatusBadge status={app.status} />
              </td>
              {onDelete && (
                <td className='actions-col'>
                  <Link className='btn btn-small btn-outline' to={`/applications/${app._id}`}>
                    View
                  </Link>
                  <Link className='btn btn-small btn-outline' to={`/applications/${app._id}/edit`}>
                    Edit
                  </Link>
                  <button type='button' className='btn btn-small btn-danger-outline' onClick={() => onDelete(app)}>
                    Delete
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}