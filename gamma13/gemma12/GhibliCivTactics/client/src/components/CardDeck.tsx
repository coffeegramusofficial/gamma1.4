import { useStrategyGame, type Card } from "@/lib/stores/useStrategyGame";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function CardDeck() {
  const { currentCards, cities, playCard, selectedCity } = useStrategyGame();
  const [selectedCard, setSelectedCard] = useState<Card | null>(null);

  const playerCities = cities.filter((c) => c.owner === "player");
  const playerMainCity = playerCities[0];

  const canAffordCard = (card: Card) => {
    if (!playerMainCity) return false;

    return Object.entries(card.cost).every(([resource, cost]) => {
      return playerMainCity.resources[resource as keyof typeof playerMainCity.resources] >= (cost || 0);
    });
  };

  const handlePlayCard = (card: Card) => {
    if (card.effect === "villagers_joining") {
      playCard(card);
      setSelectedCard(null);
    } else if (card.type === "building" && selectedCity && selectedCity.owner === "player") {
      playCard(card, selectedCity.id);
      setSelectedCard(null);
    } else {
      setSelectedCard(card);
    }
  };

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4 shadow-lg border-2 border-blue-200">
      <h2 className="text-lg font-bold text-gray-800 mb-3">Available Cards</h2>

      <div className="space-y-3">
        {currentCards.map((card) => {
          const affordable = canAffordCard(card);
          const isSelected = selectedCard?.id === card.id;

          return (
            <div
              key={card.id}
              className={`p-3 rounded-lg border-2 transition-all cursor-pointer ${
                isSelected
                  ? "border-blue-500 bg-blue-50"
                  : affordable
                  ? "border-green-300 bg-gradient-to-br from-green-50 to-blue-50 hover:border-green-400"
                  : "border-gray-300 bg-gray-100 opacity-60"
              }`}
              onClick={() => affordable && setSelectedCard(card)}
            >
              <div className="flex items-start gap-3">
                <div className="text-3xl">{card.icon}</div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-800 text-sm">{card.name}</h3>
                  <p className="text-xs text-gray-600 mt-1">{card.description}</p>

                  <div className="flex flex-wrap gap-2 mt-2">
                    {Object.entries(card.cost).map(([resource, cost]) => (
                      <span
                        key={resource}
                        className="text-xs px-2 py-1 bg-amber-100 text-amber-800 rounded-full"
                      >
                        {resource}: {cost}
                      </span>
                    ))}
                  </div>

                  {isSelected && (
                    <Button
                      onClick={() => handlePlayCard(card)}
                      className="mt-2 w-full bg-blue-600 hover:bg-blue-700 text-white"
                      size="sm"
                      disabled={!affordable || (card.type === "building" && (!selectedCity || selectedCity.owner !== "player"))}
                    >
                      {card.effect === "villagers_joining"
                        ? "Claim Village"
                        : selectedCity && selectedCity.owner === "player"
                        ? `Build in ${selectedCity.name}`
                        : "Select your city first"}
                    </Button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {currentCards.length === 0 && (
        <p className="text-sm text-gray-500 text-center py-4">
          No cards available this turn
        </p>
      )}
    </div>
  );
}
