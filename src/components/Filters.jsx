import React from "react";

const Filters = ({ search, setSearch, category, setCategory, sort, setSort, categories }) => {
  return (
    <div style={{ display: "flex", gap: "10px", margin: "20px" }}>
      
      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        {categories.map((cat, i) => (
          <option key={i} value={cat}>{cat}</option>
        ))}
      </select>

      <select value={sort} onChange={(e) => setSort(e.target.value)}>
        <option value="">Sort</option>
        <option value="low-high">Price Low → High</option>
        <option value="high-low">Price High → Low</option>
        <option value="rating">Rating</option>
      </select>

    </div>
  );
};

export default Filters;