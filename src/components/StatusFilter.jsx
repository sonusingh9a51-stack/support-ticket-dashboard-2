import { STATUSES } from '../constants';

const OPTIONS = ['All', ...STATUSES];

// A radio group: Tab moves into it, arrow keys change the selection.
export default function StatusFilter({ value, onChange }) {
  return (
    <fieldset className="filter">
      <legend>Filter by status</legend>
      {OPTIONS.map((option) => (
        <label key={option} className="filter-option">
          <input
            type="radio"
            name="status-filter"
            value={option}
            checked={value === option}
            onChange={() => onChange(option)}
          />
          {option}
        </label>
      ))}
    </fieldset>
  );
}
