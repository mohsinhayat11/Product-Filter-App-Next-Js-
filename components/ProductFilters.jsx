"use client";

import { useEffect, useRef, useState } from "react";

const CustomSelect = ({
  label,
  value,
  options,
  onChange,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  const selectedOption =
    options.find((option) => option.value === value) ||
    options[0];

  return (
    <div className="filter-group" ref={dropdownRef}>
      <label>{label}</label>

      <div className="custom-select">
        <button
          type="button"
          className={`select-trigger ${
            isOpen ? "select-trigger-active" : ""
          }`}
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
        >
          <span>{selectedOption.label}</span>

          <span
            className={`select-arrow ${
              isOpen ? "select-arrow-open" : ""
            }`}
          >
            ▼
          </span>
        </button>

        {isOpen && (
          <div className="select-menu">
            {options.map((option) => (
              <button
                key={option.value}
                type="button"
                className={`select-option ${
                  option.value === value
                    ? "select-option-active"
                    : ""
                }`}
                onClick={() => {
                  onChange(option.value);
                  setIsOpen(false);
                }}
              >
                <span>{option.label}</span>

                {option.value === value && (
                  <span className="select-check">✓</span>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const ProductFilters = ({
  search,
  setSearch,
  category,
  setCategory,
  sortOrder,
  setSortOrder,
  categories,
}) => {
  const categoryOptions = [
    {
      value: "all",
      label: "All Categories",
    },
    ...categories.map((item) => ({
      value: item,
      label: item,
    })),
  ];

  const sortOptions = [
    {
      value: "default",
      label: "Default",
    },
    {
      value: "price-asc",
      label: "Price: Low to High",
    },
    {
      value: "price-desc",
      label: "Price: High to Low",
    },
  ];

  return (
    <section className="filters">
      {/* Search */}
      <div className="filter-group search-group">
        <label htmlFor="search">Search Products</label>

        <input
          id="search"
          type="text"
          placeholder="Search by product name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Category */}
      <CustomSelect
        label="Category"
        value={category}
        options={categoryOptions}
        onChange={setCategory}
      />

      {/* Sort */}
      <CustomSelect
        label="Sort By"
        value={sortOrder}
        options={sortOptions}
        onChange={setSortOrder}
      />
    </section>
  );
};

export default ProductFilters;