"use client";

import { useState } from "react";

export default function ServerModelsList({ models }) {
  const [search, setSearch] = useState("");

  const filteredModels = models.filter((model) => {
    const searchText = search.toLowerCase();

    return (
      model.brand.toLowerCase().includes(searchText) ||
      model.model.toLowerCase().includes(searchText)
    );
  });

  return (
    <section className="server-models">
      <div className="models-search">
        <label htmlFor="model-search">Search by brand or model name:</label>
        <input
          id="model-search"
          type="text"
          placeholder="Example: BMW or A4"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <p className="result-count">
        Showing {filteredModels.length} of {models.length} models
      </p>

      {filteredModels.length === 0 ? (
        <p className="models-message">No models match your search.</p>
      ) : (
        <div className="models-list">
          {filteredModels.map((model) => (
            <article className="model-card" key={model.id}>
              <p>{model.brand}</p>
              <h2>{model.model}</h2>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
