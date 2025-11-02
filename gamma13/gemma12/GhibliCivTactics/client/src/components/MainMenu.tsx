import { useStrategyGame } from "@/lib/stores/useStrategyGame";
import { Button } from "@/components/ui/button";

export function MainMenu() {
  const { initGame } = useStrategyGame();

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-amber-100 via-green-100 to-sky-100 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 md:p-8 max-w-3xl w-full shadow-2xl border-4 border-emerald-300 my-4">
        <div className="text-center mb-6">
          <div className="text-6xl md:text-7xl mb-4">🏰</div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-blue-600 to-purple-600 animate-pulse">
            Realm Strategy
          </h1>
          
          <p className="text-gray-600 text-base md:text-lg">
            Build Your Civilization, Expand Your Empire
          </p>
        </div>

        <div className="bg-gradient-to-r from-amber-50 to-green-50 rounded-xl p-4 md:p-6 mb-6 border-2 border-emerald-200 shadow-inner">
          <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span>🎮</span> How to Play
          </h2>
          
          <div className="space-y-2 md:space-y-3 text-sm md:text-base text-gray-700">
            <p>🎴 <strong>Card Selection:</strong> Each turn, pick 1 of 2 cards to boost your city</p>
            <p>🏰 <strong>Cities:</strong> Manage cities to generate resources every turn</p>
            <p>💰 <strong>Five Resources:</strong> Money, Science, Culture, Diplomacy, Religion</p>
            <p>🏪 <strong>City Shop:</strong> Buy buildings and recruit warriors with your money</p>
            <p>⚔️ <strong>Military:</strong> Build armies and conquer enemy territories</p>
            <p>🗺️ <strong>Strategy:</strong> Balance growth, culture, and military power</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="bg-purple-50 rounded-xl p-4 border-2 border-purple-200 shadow-sm">
            <h3 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
              <span>🌍</span> The World
            </h3>
            <p className="text-sm text-gray-700">
              Compete against AI opponents to control the realm through diplomacy or conquest.
            </p>
          </div>

          <div className="bg-pink-50 rounded-xl p-4 border-2 border-pink-200 shadow-sm">
            <h3 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
              <span>🎯</span> Victory
            </h3>
            <p className="text-sm text-gray-700">
              Expand your influence and become the most powerful civilization!
            </p>
          </div>
        </div>

        <Button
          onClick={initGame}
          className="w-full bg-gradient-to-r from-emerald-600 via-blue-600 to-purple-600 hover:from-emerald-700 hover:via-blue-700 hover:to-purple-700 text-white text-lg md:text-xl py-5 md:py-6 rounded-xl shadow-lg transform transition-all hover:scale-105"
        >
          🚀 Start New Game
        </Button>
      </div>
    </div>
  );
}
