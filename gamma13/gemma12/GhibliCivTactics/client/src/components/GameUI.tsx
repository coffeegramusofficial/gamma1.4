import { useStrategyGame } from "@/lib/stores/useStrategyGame";
import { GameMap } from "./GameMap";
import { ResourcePanel } from "./ResourcePanel";
import { AllPlayersCards } from "./AllPlayersCards";
import { CityDetails } from "./CityDetails";
import { MilitaryPanel } from "./MilitaryPanel";
import { CombatScreen } from "./CombatScreen";
import { CardSelection } from "./CardSelection";
import { Button } from "@/components/ui/button";
import { playSound } from "@/lib/sounds";

export function GameUI() {
  const { phase, nextTurn, awaitingCardSelection, currentPlayer } = useStrategyGame();

  if (phase === "combat") {
    return <CombatScreen />;
  }

  return (
    <div className="w-full h-full flex flex-col">
      <CardSelection />
      
      <div className="flex-1 flex flex-col lg:grid lg:grid-cols-12 gap-2 md:gap-4 p-2 md:p-4 overflow-hidden">
        <div className="lg:col-span-8 bg-white/50 backdrop-blur-sm rounded-lg shadow-lg border-2 border-amber-200 overflow-hidden h-64 md:h-96 lg:h-auto">
          <GameMap />
        </div>

        <div className="lg:col-span-4 flex flex-row lg:flex-col gap-2 md:gap-4 overflow-x-auto lg:overflow-y-auto pb-2 md:pb-4">
          <div className="min-w-[250px] lg:min-w-0 flex-1">
            <ResourcePanel />
          </div>
          <div className="min-w-[250px] lg:min-w-0 flex-1">
            <AllPlayersCards />
          </div>
          <div className="min-w-[250px] lg:min-w-0 flex-1">
            <MilitaryPanel />
          </div>
          <div className="min-w-[250px] lg:min-w-0 flex-1">
            <CityDetails />
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-emerald-600 to-blue-600 p-2 md:p-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-white text-center sm:text-left">
            <p className="text-xs md:text-sm opacity-90">
              {currentPlayer === "player" 
                ? awaitingCardSelection 
                  ? "⏳ Choose your card to continue..."
                  : "Build your civilization"
                : `⏳ ${currentPlayer}'s turn...`}
            </p>
            <p className="text-xs opacity-75 hidden sm:block">
              {currentPlayer === "player" 
                ? "Manage resources, build improvements, and expand your realm"
                : "AI is making their moves"}
            </p>
          </div>
          <Button
            onClick={() => {
              playSound('endTurn');
              nextTurn();
            }}
            disabled={awaitingCardSelection}
            className="bg-white text-emerald-700 hover:bg-emerald-50 font-bold px-6 md:px-8 py-2 md:py-3 text-base md:text-lg shadow-lg disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
          >
            End Turn →
          </Button>
        </div>
      </div>
    </div>
  );
}
