import React from "react";
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { SORT_OPTIONS } from '../utils/constants';

const FilterBar = ({ filters, setFilters, onClearFilters }) => {
  const handleSearchChange = (e) => {
    setFilters({ ...filters, query: e.target.value });
  };

  const handleSortChange = (e) => {
    const [sortBy, sortType] = e.target.value.split('-');
    setFilters({ ...filters, sortBy, sortType });
  };

  const handleTagsChange = (e) => {
    setFilters({ ...filters, tags: e.target.value });
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-4 mb-6">
      <div className="flex flex-col md:flex-row gap-4">
        {/* Search */}
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search notes by title or content..."
            value={filters.query}
            onChange={handleSearchChange}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        {/* Sort */}
        <div className="relative">
          <SlidersHorizontal className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <select
            value={`${filters.sortBy}-${filters.sortType}`}
            onChange={handleSortChange}
            className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 appearance-none bg-white"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Tags Filter */}
        <div className="flex-1 md:flex-initial md:w-64">
          <input
            type="text"
            placeholder="Filter by tags (comma separated)"
            value={filters.tags}
            onChange={handleTagsChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        {/* Clear Filters */}
        {(filters.query || filters.tags) && (
          <button
            onClick={onClearFilters}
            className="flex items-center justify-center px-4 py-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 mr-1" />
            Clear
          </button>
        )}
      </div>
    </div>
  );
};

export default FilterBar;