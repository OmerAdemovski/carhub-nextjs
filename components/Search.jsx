export default function Search({ search, setSearch }) {
  function handleSubmit(event) {
    event.preventDefault();
  }

  return (
    <form className="search" onSubmit={handleSubmit}>
      <label htmlFor="car-search">Search by company or model:</label>

      <div className="search-row">
        <input
          id="car-search"
          type="text"
          placeholder="Example: BMW or A3"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        {search && (
          <button type="button" onClick={() => setSearch("")}>
            Clear
          </button>
        )}
      </div>
    </form>
  );
}
