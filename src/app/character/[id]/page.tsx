"use client";
import { useQuery } from "@tanstack/react-query";
import { getCharacterById } from "@/lib/api";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { ArrowLeft, Heart } from "lucide-react";
import useFavorites from "@/hooks/useFavorites";

export default function CharacterDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { favorites, toggleFavorite, isPending } = useFavorites();
  const characterId = params.id as string;

  const { data: character, isLoading, isError, refetch } = useQuery({
    queryKey: ["character", characterId],
    queryFn: () => getCharacterById(characterId),
    enabled: !!characterId,
  });

  const isFavorite = favorites.includes(character?.id || 0);
  const isCharacterPending = character ? isPending(character.id) : false;

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'alive':
        return 'bg-green-500';
      case 'dead':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getGenderIcon = (gender: string) => {
    switch (gender.toLowerCase()) {
      case 'male':
        return '♂️';
      case 'female':
        return '♀️';
      case 'genderless':
        return '⚪';
      default:
        return '❓';
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-6 py-8">
          <div className="flex justify-center items-center min-h-[60vh]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent mx-auto mb-4"></div>
              <p className="text-lg text-gray-900 dark:text-white font-medium">Loading character...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (isError || !character) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-6 py-8">
          <div className="flex justify-center items-center min-h-[60vh]">
            <div className="text-center">
              <div className="text-red-500 text-6xl mb-4">⚠️</div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Character not found
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                The character you&apos;re looking for doesn&apos;t exist in this dimension.
              </p>
              <div className="flex gap-3 justify-center">
                <button
                  onClick={() => refetch()}
                  className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2.5 px-5 rounded-lg transition-colors duration-200"
                >
                  Try Again
                </button>
                <button
                  onClick={() => router.push('/')}
                  className="bg-gray-500 hover:bg-gray-600 text-white font-semibold py-2.5 px-5 rounded-lg transition-colors duration-200"
                >
                  Go Back
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <button
            onClick={() => router.push('/')}
            className="flex items-center text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Characters
          </button>
        </div>
      </div>

      {/* Character Detail */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
          {/* Character Header */}
          <div className="relative">
            <div className="h-48 bg-gradient-to-r from-blue-500 to-purple-600"></div>
            <div className="absolute -bottom-16 left-8">
              <div className="relative">
                <Image
                  src={character.image}
                  alt={character.name}
                  width={128}
                  height={128}
                  className="rounded-full border-4 border-white dark:border-gray-800 shadow-lg"
                />
                <button
                  onClick={() => toggleFavorite(character.id)}
                  disabled={isCharacterPending}
                  className={`absolute -top-3 -right-3 p-3 rounded-full shadow-xl transition-all duration-300 transform hover:scale-110 active:scale-95 ${
                    isCharacterPending
                      ? 'bg-gray-400 dark:bg-gray-600 text-gray-200 cursor-not-allowed'
                      : isFavorite
                      ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-red-500/50 hover:shadow-red-500/70'
                      : 'bg-white dark:bg-gray-700 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-gray-500/20 hover:shadow-red-500/30'
                  }`}
                >
                  {isCharacterPending ? (
                    <div className="w-6 h-6 animate-spin rounded-full border-2 border-gray-300 border-t-transparent"></div>
                  ) : (
                    <Heart 
                      className={`w-6 h-6 transition-all duration-300 ${
                        isFavorite 
                          ? 'fill-current animate-pulse' 
                          : 'hover:scale-110'
                      }`} 
                    />
                  )}
                </button>
                {/* Favorite animation overlay */}
                {isFavorite && !isCharacterPending && (
                  <div className="absolute -top-3 -right-3 w-14 h-14 rounded-full bg-red-500/20 animate-ping"></div>
                )}
              </div>
            </div>
          </div>

          {/* Character Info */}
          <div className="pt-20 pb-8 px-8">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Left Column - Basic Info */}
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                  {character.name}
                </h1>
                
                <div className="space-y-4">
                  {/* Status */}
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Status:</span>
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${getStatusColor(character.status)}`}></div>
                      <span className="font-medium text-gray-900 dark:text-white">{character.status}</span>
                    </div>
                  </div>

                  {/* Species */}
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Species:</span>
                    <span className="font-medium text-gray-900 dark:text-white">{character.species}</span>
                  </div>

                  {/* Gender */}
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Gender:</span>
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{getGenderIcon(character.gender)}</span>
                      <span className="font-medium text-gray-900 dark:text-white">{character.gender}</span>
                    </div>
                  </div>

                  {/* Origin */}
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Origin:</span>
                    <span className="font-medium text-gray-900 dark:text-white">{character.origin.name}</span>
                  </div>
                </div>
              </div>

              {/* Right Column - Episodes */}
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Appearances ({character.episode.length} episodes)
                </h3>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 max-h-64 overflow-y-auto">
                  <div className="space-y-2">
                    {character.episode.map((episodeUrl: string, index: number) => {
                      const episodeNumber = episodeUrl.split('/').pop();
                      return (
                        <div
                          key={episodeUrl}
                          className="flex items-center justify-between py-2 px-3 bg-white dark:bg-gray-600 rounded-md"
                        >
                          <span className="text-sm font-medium text-gray-900 dark:text-white">
                            Episode {episodeNumber}
                          </span>
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            #{index + 1}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 