import { useStrategyGame } from "@/lib/stores/useStrategyGame";

export function MilitaryPanel() {
  const { playerArmyDeck } = useStrategyGame();

  const totalAttack = playerArmyDeck.reduce((sum, unit) => sum + unit.attack, 0);
  const totalDefense = playerArmyDeck.reduce((sum, unit) => sum + unit.defense, 0);

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4 shadow-lg border-2 border-red-200">
      <h2 className="text-lg font-bold text-gray-800 mb-3">⚔️ Army Deck</h2>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-red-50 p-3 rounded-lg text-center">
          <p className="text-xs text-gray-600 mb-1">Total Attack</p>
          <p className="text-2xl font-bold text-red-600">{totalAttack}</p>
        </div>
        <div className="bg-blue-50 p-3 rounded-lg text-center">
          <p className="text-xs text-gray-600 mb-1">Total Defense</p>
          <p className="text-2xl font-bold text-blue-600">{totalDefense}</p>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-semibold text-gray-700">
            Units ({playerArmyDeck.length}/5)
          </h3>
        </div>

        {playerArmyDeck.length > 0 ? (
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {playerArmyDeck.map((unit) => (
              <div
                key={unit.id}
                className="flex items-center justify-between bg-gradient-to-r from-red-50 to-blue-50 p-2 rounded"
              >
                <span className="text-sm font-medium text-gray-800">
                  {unit.name}
                </span>
                <div className="flex gap-2 text-xs">
                  <span className="text-red-600 font-semibold">
                    ATK: {unit.attack}
                  </span>
                  <span className="text-blue-600 font-semibold">
                    DEF: {unit.defense}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-500 text-center py-4">
            No units recruited yet
          </p>
        )}
      </div>

      <p className="text-xs text-gray-500 text-center">
        Recruit warriors from your cities' shops
      </p>
    </div>
  );
}
