import './SearchBar.css';

function SearchBar({ query, onChange }) {
  return (
    <div className="search-bar card">
      <div className="search-bar__icon">🔍</div>
      <input
        id="searchStudents"
        type="text"
        className="search-bar__input"
        placeholder="Search students by name…"
        value={query}
        onChange={(e) => onChange(e.target.value)}
        autoComplete="off"
        aria-label="Search students"
      />
      {query && (
        <button
          className="search-bar__clear"
          onClick={() => onChange('')}
          aria-label="Clear search"
          title="Clear"
        >
          ✕
        </button>
      )}
    </div>
  );
}

export default SearchBar;
