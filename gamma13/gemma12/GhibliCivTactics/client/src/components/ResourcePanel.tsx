import { useStrategyGame } from "@/lib/stores/useStrategyGame";
import { useMemo } from "react";
import { DollarSign, FlaskConical, Palette, Handshake, Sparkles, type LucideIcon } from "lucide-react";

const resourceIcons: Record<string, LucideIcon> = {
  money: DollarSign,
  science: FlaskConical,
  culture: Palette,
  diplomacy: Handshake,
  religion: Sparkles,
};

export function ResourcePanel() {
  const { cities, turn } = useStrategyGame();

  const playerResources = useMemo(() => {
    const playerCities = cities.filter((c) => c.owner === "player");
    return playerCities.reduce(
      (acc, city) => ({
        money: acc.money + city.resources.money,
        science: acc.science + city.resources.science,
        culture: acc.culture + city.resources.culture,
        diplomacy: acc.diplomacy + city.resources.diplomacy,
        religion: acc.religion + city.resources.religion,
      }),
      { money: 0, science: 0, culture: 0, diplomacy: 0, religion: 0 }
    );
  }, [cities]);

  const playerProduction = useMemo(() => {
    const playerCities = cities.filter((c) => c.owner === "player");
    return playerCities.reduce(
      (acc, city) => {
        const production = { ...city.baseProduction };
        city.improvements.forEach((imp) => {
          Object.entries(imp.bonusPerTurn).forEach(([resource, value]) => {
            production[resource as keyof typeof production] += value || 0;
          });
        });
        return {
          money: acc.money + production.money,
          science: acc.science + production.science,
          culture: acc.culture + production.culture,
          diplomacy: acc.diplomacy + production.diplomacy,
          religion: acc.religion + production.religion,
        };
      },
      { money: 0, science: 0, culture: 0, diplomacy: 0, religion: 0 }
    );
  }, [cities]);

  const playerCities = useMemo(() => {
    return cities.filter((c) => c.owner === "player");
  }, [cities]);

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4 shadow-lg border-2 border-emerald-200">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h2 className="text-lg font-bold text-gray-800">Your Empire</h2>
          <p className="text-xs text-gray-600">{playerCities.length} {playerCities.length === 1 ? 'City' : 'Cities'}</p>
        </div>
        <div className="text-sm font-semibold text-emerald-600 bg-emerald-100 px-3 py-1 rounded-full">
          Turn {turn}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2">
        {Object.entries(playerResources).map(([resource, amount]) => {
          const Icon = resourceIcons[resource];
          return (
            <div
              key={resource}
              className="flex items-center justify-between bg-gradient-to-r from-amber-50 to-transparent p-2 rounded-lg"
            >
              <div className="flex items-center gap-2">
                <Icon size={20} className="text-amber-600" />
                <span className="font-medium text-gray-700 capitalize">
                  {resource}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-gray-900">
                  {Math.floor(amount)}
                </span>
                <span className="text-xs text-green-600">
                  +{playerProduction[resource as keyof typeof playerProduction]}/turn
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
