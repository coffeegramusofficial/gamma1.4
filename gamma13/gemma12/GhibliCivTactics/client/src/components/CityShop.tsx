import { useStrategyGame } from "@/lib/stores/useStrategyGame";
import { Button } from "@/components/ui/button";
import { playSound } from "@/lib/sounds";
import { getIconComponent } from "@/lib/iconMapping";
import { Swords, Coins } from "lucide-react";

const AVAILABLE_BUILDINGS = [
  {
    id: "shop_theater",
    name: "Theater",
    description: "+4 Culture",
    cost: { money: 20 },
    effect: { culture: 4 },
    icon: "theater",
  },
  {
    id: "shop_library",
    name: "Library",
    description: "+4 Science",
    cost: { money: 20 },
    effect: { science: 4 },
    icon: "library",
  },
  {
    id: "shop_temple",
    name: "Temple",
    description: "+4 Religion",
    cost: { money: 20 },
    effect: { religion: 4 },
    icon: "temple",
  },
  {
    id: "shop_trade_post",
    name: "Trade Post",
    description: "+4 Money",
    cost: { money: 15 },
    effect: { money: 4 },
    icon: "trade_post",
  },
  {
    id: "shop_embassy",
    name: "Embassy",
    description: "+4 Diplomacy",
    cost: { money: 20 },
    effect: { diplomacy: 4 },
    icon: "embassy",
  },
  {
    id: "shop_market",
    name: "Market",
    description: "+6 Money",
    cost: { money: 35 },
    effect: { money: 6 },
    icon: "market",
  },
  {
    id: "shop_university",
    name: "University",
    description: "+6 Science",
    cost: { money: 40 },
    effect: { science: 6 },
    icon: "university",
  },
  {
    id: "shop_cathedral",
    name: "Cathedral",
    description: "+6 Religion",
    cost: { money: 40 },
    effect: { religion: 6 },
    icon: "cathedral",
  },
  {
    id: "shop_museum",
    name: "Museum",
    description: "+6 Culture",
    cost: { money: 40 },
    effect: { culture: 6 },
    icon: "museum",
  },
  {
    id: "shop_consulate",
    name: "Consulate",
    description: "+6 Diplomacy",
    cost: { money: 40 },
    effect: { diplomacy: 6 },
    icon: "consulate",
  },
];

export function CityShop({ cityId }: { cityId: string }) {
  const { cities, purchaseBuilding, purchaseUnit } = useStrategyGame();
  const city = cities.find((c) => c.id === cityId);

  if (!city || city.owner !== "player") {
    return null;
  }

  const canAffordBuilding = (buildingId: string) => {
    const building = AVAILABLE_BUILDINGS.find((b) => b.id === buildingId);
    if (!building) return false;

    return Object.entries(building.cost).every(([resource, cost]) => {
      return city.resources[resource as keyof typeof city.resources] >= (cost || 0);
    });
  };

  const canAffordUnit = city.resources.money >= 50;

  return (
    <div className="mt-4 pt-3 border-t border-gray-200">
      <h3 className="text-base font-bold text-gray-800 mb-3">City Management</h3>

      <div className="mb-4">
        <h4 className="text-sm font-semibold text-gray-700 mb-2">Available Buildings</h4>
        <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
          {AVAILABLE_BUILDINGS.map((building) => {
            const affordable = canAffordBuilding(building.id);
            const IconComponent = getIconComponent(building.icon);

            return (
              <div
                key={building.id}
                className={`p-2 rounded border-2 ${
                  affordable
                    ? "border-green-300 bg-green-50"
                    : "border-gray-300 bg-gray-100 opacity-60"
                }`}
              >
                <div className="flex items-start gap-2">
                  <IconComponent size={24} className="text-emerald-600" />
                  <div className="flex-1">
                    <p className="text-xs font-bold text-gray-800">
                      {building.name}
                    </p>
                    <p className="text-xs text-gray-600">{building.description}</p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {Object.entries(building.cost).map(([resource, cost]) => (
                        <span
                          key={resource}
                          className="text-xs px-1 py-0.5 bg-amber-100 text-amber-800 rounded"
                        >
                          {resource}: {cost}
                        </span>
                      ))}
                    </div>
                    <Button
                      onClick={() => {
                        playSound('purchase');
                        purchaseBuilding(cityId, building);
                      }}
                      disabled={!affordable}
                      className="mt-2 w-full h-7 text-xs bg-green-600 hover:bg-green-700 disabled:bg-gray-300"
                    >
                      Build
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-gray-700 mb-2">Military Recruitment</h4>
        <div
          className={`p-3 rounded border-2 ${
            canAffordUnit
              ? "border-red-300 bg-red-50"
              : "border-gray-300 bg-gray-100 opacity-60"
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Swords size={20} className="text-red-600" />
              <div>
                <p className="text-sm font-bold text-gray-800">Warrior</p>
                <p className="text-xs text-gray-600">ATK: 10-14, DEF: 8-12</p>
              </div>
            </div>
            <div className="flex items-center gap-1 px-2 py-1 bg-amber-100 text-amber-800 rounded">
              <Coins size={14} />
              <span className="text-xs font-semibold">50</span>
            </div>
          </div>
          <Button
            onClick={() => {
              playSound('purchase');
              purchaseUnit(cityId);
            }}
            disabled={!canAffordUnit}
            className="w-full bg-red-600 hover:bg-red-700 disabled:bg-gray-300"
            size="sm"
          >
            Recruit
          </Button>
        </div>
      </div>
    </div>
  );
}
