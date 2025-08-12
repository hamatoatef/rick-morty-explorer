"use client";
import { useState } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { getCharacters } from "@/lib/api";
import CharacterCard from "@/components/CharacterCard";
import Header from "@/components/Header";
import FilterBar, { FilterOptions } from "@/components/FilterBar";
import useFavorites from "@/hooks/useFavorites";
import useInfiniteScroll from "@/hooks/useInfiniteScroll";
import { filterAndSortCharacters, getFilteredCharacterCount } from "@/lib/filterUtils";
import { Character } from "@/types/character";

export default function CharactersPage() {
  const { favorites, toggleFavorite, isPending } = useFavorites();

  const [filters, setFilters] = useState<FilterOptions>({
    name: '',
    status: '',
    gender: '',
    sortOrder: 'asc',
    showFavorites: false,
  });

  const {
    data,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch
  } = useInfiniteQuery({
    queryKey: ["characters"],
    queryFn: ({ pageParam = 1 }) => getCharacters({ page: pageParam }),
    getNextPageParam: (lastPage) => {
      if (lastPage.info.next) {
        const url = new URL(lastPage.info.next);
        const page = url.searchParams.get("page");
        return page ? parseInt(page) : undefined;
      }
      return undefined;
    },
    initialPageParam: 1,
  });

  // Enable automatic infinite scroll
  useInfiniteScroll({
    hasNextPage: !!hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  });

  // Get all characters and apply filters
  const allCharacters = data?.pages.flatMap(page => page.results) || [];
  const filteredCharacters = filterAndSortCharacters(allCharacters, filters, favorites);
  const filteredCount = getFilteredCharacterCount(allCharacters, filters, favorites);

  if (isLoading) return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Header />
      <div className="flex justify-center items-center min-h-[50vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-10 w-10 border-4 border-blue-500 border-t-transparent mx-auto mb-3"></div>
          <p className="text-lg text-gray-900 dark:text-white font-medium">Loading characters...</p>
        </div>
      </div>
    </div>
  );

  if (isError) return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Header />
      <div className="flex justify-center items-center min-h-[50vh]">
        <div className="text-center">
          <div className="text-red-500 text-5xl mb-3">⚠️</div>
          <p className="text-lg text-gray-900 dark:text-white font-medium mb-4">Failed to load characters</p>
          <button 
            onClick={() => refetch()} 
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2.5 px-5 rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl"
          >
            Try Again
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Header />
      <main className="max-w-7xl mx-auto px-6 py-6">
        {/* Filter Bar */}
        <FilterBar 
          filters={filters} 
          onFiltersChange={setFilters} 
          favoritesCount={favorites.length}
        />
        
        {/* Results Count */}
        <div className="mb-4">
          <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
            {filters.showFavorites 
              ? `Showing ${filteredCount} of ${favorites.length} favorite characters`
              : `Showing ${filteredCount} of ${allCharacters.length} characters`
            }
            {filters.name || filters.status || filters.gender ? ' (filtered)' : ''}
          </p>
        </div>

        {/* Characters Grid */}
        {filteredCharacters.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredCharacters.map((char: Character) => (
        <CharacterCard
          key={char.id}
          character={char}
          onToggleFavorite={toggleFavorite}
          isFavorite={favorites.includes(char.id)}
                isPending={isPending(char.id)}
        />
      ))}
          </div>
        ) : (
          <div className="text-center py-10">
            <div className="text-5xl mb-3">
              {filters.showFavorites ? "💔" : "🔍"}
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              {filters.showFavorites ? "No favorite characters found" : "No characters found"}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              {filters.showFavorites 
                ? "Start adding characters to your favorites to see them here!"
                : "Try adjusting your filters or search terms"
              }
            </p>
            <button
              onClick={() => setFilters({
                name: '',
                status: '',
                gender: '',
                sortOrder: 'asc',
                showFavorites: false,
              })}
              className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200"
            >
              Clear Filters
            </button>
          </div>
        )}
        
        {/* Loading More Indicator */}
        {isFetchingNextPage && (
          <div className="flex justify-center mt-8 pb-6">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-4 border-blue-500 border-t-transparent mx-auto mb-3"></div>
              <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Loading more characters...</p>
            </div>
          </div>
        )}
        
        {/* End of Results */}
        {!hasNextPage && allCharacters.length > 0 && filteredCharacters.length > 0 && (
          <div className="text-center mt-8 pb-6">
            <div className="text-3xl mb-3">🌌</div>
            <p className="text-gray-600 dark:text-gray-400 text-lg font-medium">You&apos;ve reached the end of the multiverse!</p>
            <p className="text-gray-500 dark:text-gray-500 text-sm mt-1">All {allCharacters.length} characters loaded</p>
          </div>
        )}
      </main>
    </div>
  );
}
