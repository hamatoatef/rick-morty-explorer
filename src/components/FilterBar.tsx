import { useState } from 'react';

export interface FilterOptions {
  name: string;
  status: string;
  gender: string;
  sortOrder: 'asc' | 'desc';
  showFavorites: boolean;
}

interface FilterBarProps {
  filters: FilterOptions;
  onFiltersChange: (filters: FilterOptions) => void;
  favoritesCount: number;
}

export default function FilterBar({ filters, onFiltersChange, favoritesCount }: FilterBarProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleFilterChange = (key: keyof FilterOptions, value: string | boolean) => {
    onFiltersChange({
      ...filters,
      [key]: value,
    });
  };

  const clearFilters = () => {
    onFiltersChange({
      name: '',
      status: '',
      gender: '',
      sortOrder: 'asc',
      showFavorites: false,
    });
  };

  const hasActiveFilters = filters.name || filters.status || filters.gender || filters.showFavorites;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4 mb-6">
      {/* Search and Controls Row */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        {/* Search Bar */}
        <div className="flex-1 max-w-md">
          <div className="relative">
            <input
              type="text"
              placeholder="Search characters..."
              value={filters.name}
              onChange={(e) => handleFilterChange('name', e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors text-sm"
            />
            <svg
              className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </div>

        {/* Sort Controls */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-gray-700 dark:text-gray-300">Sort:</span>
            <button
              onClick={() => handleFilterChange('sortOrder', filters.sortOrder === 'asc' ? 'desc' : 'asc')}
              className="px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors text-sm font-medium"
            >
              Name {filters.sortOrder === 'asc' ? 'A-Z' : 'Z-A'}
            </button>
          </div>

          {/* Favorites Filter */}
          <button
            onClick={() => handleFilterChange('showFavorites', !filters.showFavorites)}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
              filters.showFavorites
                ? 'bg-red-500 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            <span>❤️</span>
            <span>Favorites</span>
            {favoritesCount > 0 && (
              <span className="bg-white dark:bg-gray-800 text-red-500 dark:text-red-400 text-xs font-bold px-1.5 py-0.5 rounded-full">
                {favoritesCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              isExpanded || (hasActiveFilters && !filters.showFavorites)
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            Filters
          </button>
        </div>
      </div>

      {/* Expanded Filters */}
      {isExpanded && (
        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-600 space-y-4">
          {/* Status Filter */}
          <div>
            <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-2 uppercase tracking-wide">
              Status
            </label>
            <div className="flex flex-wrap gap-2">
              {['', 'Alive', 'Dead', 'unknown'].map((status) => (
                <button
                  key={status}
                  onClick={() => handleFilterChange('status', status)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                    filters.status === status
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  {status || 'All'}
                </button>
              ))}
            </div>
          </div>

          {/* Gender Filter */}
          <div>
            <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-2 uppercase tracking-wide">
              Gender
            </label>
            <div className="flex flex-wrap gap-2">
              {['', 'Female', 'Male', 'Genderless', 'unknown'].map((gender) => (
                <button
                  key={gender}
                  onClick={() => handleFilterChange('gender', gender)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                    filters.gender === gender
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  {gender || 'All'}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Active Filters Display */}
      {hasActiveFilters && (
        <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-600">
          <div className="flex items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {filters.name && (
                <span className="inline-flex items-center px-2 py-1 rounded-md text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200">
                  Name: {filters.name}
                  <button
                    onClick={() => handleFilterChange('name', '')}
                    className="ml-1.5 text-blue-600 dark:text-blue-300 hover:text-blue-800 dark:hover:text-blue-100"
                  >
                    ×
                  </button>
                </span>
              )}
              {filters.status && (
                <span className="inline-flex items-center px-2 py-1 rounded-md text-xs bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200">
                  Status: {filters.status}
                  <button
                    onClick={() => handleFilterChange('status', '')}
                    className="ml-1.5 text-green-600 dark:text-green-300 hover:text-green-800 dark:hover:text-green-100"
                  >
                    ×
                  </button>
                </span>
              )}
              {filters.gender && (
                <span className="inline-flex items-center px-2 py-1 rounded-md text-xs bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200">
                  Gender: {filters.gender}
                  <button
                    onClick={() => handleFilterChange('gender', '')}
                    className="ml-1.5 text-purple-600 dark:text-purple-300 hover:text-purple-800 dark:hover:text-purple-100"
                  >
                    ×
                  </button>
                </span>
              )}
              {filters.showFavorites && (
                <span className="inline-flex items-center px-2 py-1 rounded-md text-xs bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200">
                  ❤️ Favorites
                  <button
                    onClick={() => handleFilterChange('showFavorites', false)}
                    className="ml-1.5 text-red-600 dark:text-red-300 hover:text-red-800 dark:hover:text-red-100"
                  >
                    ×
                  </button>
                </span>
              )}
            </div>
            <button
              onClick={clearFilters}
              className="text-xs text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 font-medium transition-colors"
            >
              Clear all
            </button>
          </div>
        </div>
      )}
    </div>
  );
} 