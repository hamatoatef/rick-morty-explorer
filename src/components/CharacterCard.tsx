import { Character } from "@/types/character";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Heart } from "lucide-react";

interface Props {
  character: Character;
  onToggleFavorite: (id: number) => void;
  isFavorite: boolean;
  isPending?: boolean;
}

export default function CharacterCard({ character, onToggleFavorite, isFavorite, isPending = false }: Props) {
  const router = useRouter();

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

  const handleCardClick = (e: React.MouseEvent) => {
    // Only navigate if the click target is not the favorite button
    if (!(e.target as HTMLElement).closest('button')) {
      router.push(`/character/${character.id}`);
    }
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    e.nativeEvent.stopImmediatePropagation();
    onToggleFavorite(character.id);
  };

  return (
    <div 
      data-testid="character-card"
      className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden border border-gray-100 dark:border-gray-700 cursor-pointer"
      onClick={handleCardClick}
    >
      <div className="relative">
        <Image 
          src={character.image} 
          alt={character.name} 
          className="w-full h-64 object-cover" 
          width={300} 
          height={300} 
        />
        <div 
          className="absolute top-3 right-3 z-10"
          onClick={(e) => e.stopPropagation()}
        >
          <button 
            data-testid="favorite-button"
            onClick={handleFavoriteClick}
            disabled={isPending}
            className={`p-2.5 rounded-full shadow-xl transition-all duration-300 transform hover:scale-110 active:scale-95 ${
              isPending
                ? 'bg-gray-400 dark:bg-gray-600 text-gray-200 cursor-not-allowed'
                : isFavorite
                ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-red-500/50 hover:shadow-red-500/70'
                : 'bg-white dark:bg-gray-700 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-gray-500/20 hover:shadow-red-500/30'
            }`}
          >
            {isPending ? (
              <div className="w-5 h-5 animate-spin rounded-full border-2 border-gray-300 border-t-transparent"></div>
            ) : (
              <Heart 
                className={`w-5 h-5 transition-all duration-300 ${
                  isFavorite 
                    ? 'fill-current animate-pulse' 
                    : 'hover:scale-110'
                }`} 
              />
            )}
          </button>
        </div>
        {/* Favorite animation overlay */}
        {isFavorite && !isPending && (
          <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-red-500/20 animate-ping z-5"></div>
        )}
        <div className={`absolute bottom-3 left-3 px-2 py-1 rounded-full text-xs font-semibold text-white ${getStatusColor(character.status)}`}>
          {character.status}
        </div>
      </div>
      
      <div className="p-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2 line-clamp-1">
          {character.name}
        </h2>
        <p className="text-gray-600 dark:text-gray-300 font-medium mb-1">
          {character.species}
        </p>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {character.gender} • {character.origin.name}
        </p>
      </div>
    </div>
  );
}
