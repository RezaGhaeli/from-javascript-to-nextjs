const Toolbar = (props) => {
  return (
    <div className="toolbar">
      <input
        type="search"
        placeholder="Search titles…"
        value={props.query}
        onChange={(e) => props.onQueryChange(e.target.value)}
      />
      <label>
        Sort by
        <select value={props.sortBy} onChange={(e) => props.onSortChange(e.target.value)}>
          <option value="title">Title</option>
          <option value="rating">Rating</option>
          <option value="year">Newest</option>
        </select>
      </label>
      { props.isPending && <span className="pending">Updating list…</span> }
    </div>
  );
};

export default Toolbar;
