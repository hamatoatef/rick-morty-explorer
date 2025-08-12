import { Character } from "@/types/character";
import { FilterOptions } from "@/components/FilterBar";

export function filterAndSortCharacters(
  characters: Character[],
  filters: FilterOptions,
  favorites: number[] = []
): Character[] {
  let filteredCharacters = [...characters];

  // Apply favorites filter first
  if (filters.showFavorites) {
    filteredCharacters = filteredCharacters.filter((character) =>
      favorites.includes(character.id)
    );
  }

  // Apply name filter
  if (filters.name) {
    filteredCharacters = filteredCharacters.filter((character) =>
      character.name.toLowerCase().includes(filters.name.toLowerCase())
    );
  }

  // Apply status filter
  if (filters.status) {
    filteredCharacters = filteredCharacters.filter(
      (character) => character.status === filters.status
    );
  }

  // Apply gender filter
  if (filters.gender) {
    filteredCharacters = filteredCharacters.filter(
      (character) => character.gender === filters.gender
    );
  }

  // Apply sorting by name only
  filteredCharacters.sort((a, b) => {
    const aName = a.name.toLowerCase();
    const bName = b.name.toLowerCase();

    if (filters.sortOrder === 'asc') {
      return aName.localeCompare(bName);
    } else {
      return bName.localeCompare(aName);
    }
  });

  return filteredCharacters;
}

export function getFilteredCharacterCount(
  characters: Character[],
  filters: FilterOptions,
  favorites: number[] = []
): number {
  return filterAndSortCharacters(characters, filters, favorites).length;
} 