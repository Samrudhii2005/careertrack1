import { STATUSES } from '../utils/constants';

export default function SearchFilterBar({ filters, onChange, onClear, hasFilters }) {
  const handleChange = (event) => {
    onChange({ ...filters, [event.target.name]: event.target.value });
  };

  return (
    <div className='filter-bar'>
      <input
        type='search'
        name='search'
        className='input search-input'
        placeholder='Search by company or role'
        value={filters.search}
        onChange={handleChange}
        aria-label='Search applications'
      />
      <select name='status' className='input' value={filters.status} onChange={handleChange} aria-label='Filter by status'>
        <option value=''>All statuses</option>
        {STATUSES.map((status) => (
          <option key={status} value={status}>
            {status}
          </option>
        ))}
      </select>
      <select name='sort' className='input' value={filters.sort} onChange={handleChange} aria-label='Sort by date'>
        <option value='newest'>Newest first</option>
        <option value='oldest'>Oldest first</option>
      </select>
      {hasFilters && (
        <button type='button' className='btn btn-outline' onClick={onClear}>
          Clear
        </button>
      )}
    </div>
  );
}