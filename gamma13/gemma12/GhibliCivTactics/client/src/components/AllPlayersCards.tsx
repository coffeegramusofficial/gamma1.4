import { useStrategyGame } from "@/lib/stores/useStrategyGame";

const ownerNames: Record<string, string> = {
  player: "Your Cards",
  independent1: "Aria's Cards",
  independent2: "Luna's Cards",
  empire: "Empire's Cards",
};

const ownerColors: Record<string, string> = {
  player: "bg-green-50 border-green-300",
  independent1: "bg-blue-50 border-blue-300",
  independent2: "bg-purple-50 border-purple-300",
  empire: "bg-red-50 border-red-300",
};

export function AllPlayersCards() {
  const { playerCards } = useStrategyGame();

  const allOwners = Array.from(playerCards.keys());

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4 shadow-lg border-2 border-indigo-200">
      <h2 className="text-lg font-bold text-gray-800 mb-3">🎴 Drawn Cards This Turn</h2>

      <div className="space-y-3 max-h-96 overflow-y-auto">
        {allOwners.map((owner) => {
          const cards = playerCards.get(owner) || [];
          const ownerName = ownerNames[owner] || owner;
          const colorClass = ownerColors[owner] || "bg-gray-50 border-gray-300";

          return (
            <div key={owner} className={`p-3 rounded-lg border-2 ${colorClass}`}>
              <h3 className="text-sm font-semibold text-gray-800 mb-2">
                {ownerName}
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {cards.map((card) => (
                  <div
                    key={card.id}
                    className="bg-white/80 p-2 rounded border border-gray-200"
                  >
                    <div className="flex items-start gap-2">
                      <span className="text-lg">{card.icon}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-gray-800 truncate">
                          {card.name}
                        </p>
                        <p className="text-xs text-gray-600 line-clamp-2">
                          {card.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <p className="text-xs text-gray-500 mt-3 text-center">
        All players draw 2 random cards each turn from the common deck
      </p>
    </div>
  );
}
