import { useStrategyGame } from "@/lib/stores/useStrategyGame";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

export function CombatScreen() {
  const {
    combatAttacker,
    combatDefender,
    playerArmyDeck,
    endCombat,
    cities,
  } = useStrategyGame();

  const [combatLog, setCombatLog] = useState<string[]>([]);
  const [combatResult, setCombatResult] = useState<"victory" | "defeat" | null>(null);

  useEffect(() => {
    if (combatAttacker && combatDefender) {
      simulateCombat();
    }
  }, [combatAttacker, combatDefender]);

  const simulateCombat = () => {
    const log: string[] = [];
    log.push("⚔️ Battle Begins!");
    log.push("");

    const attackerPower = playerArmyDeck.reduce(
      (sum, unit) => sum + unit.attack,
      0
    );

    const defenderCities = cities.filter((c) => c.id === combatDefender?.id);
    const defenderPower = defenderCities.reduce(
      (sum, city) => sum + city.resources.diplomacy * 2 + 30,
      0
    );

    log.push(`Your Army Power: ${attackerPower}`);
    log.push(`Defender Power: ${defenderPower}`);
    log.push("");

    playerArmyDeck.forEach((unit, i) => {
      log.push(`${unit.name} charges! (ATK: ${unit.attack})`);
    });

    log.push("");
    log.push("⚔️ Clash of forces...");
    log.push("");

    const randomFactor = Math.random() * 20 - 10;
    const finalAttackPower = attackerPower + randomFactor;

    if (finalAttackPower > defenderPower) {
      log.push("🎉 VICTORY!");
      log.push(`${combatDefender?.name} has been conquered!`);
      setCombatResult("victory");
    } else {
      log.push("💔 DEFEAT!");
      log.push("Your forces have been repelled!");
      setCombatResult("defeat");
    }

    setCombatLog(log);
  };

  if (!combatAttacker || !combatDefender) return null;

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-red-100 via-orange-50 to-yellow-100 rounded-lg p-6 max-w-2xl w-full shadow-2xl border-4 border-red-300">
        <h2 className="text-3xl font-bold text-center mb-4 text-red-800">
          ⚔️ Battle for {combatDefender.name}
        </h2>

        <div className="bg-white/80 rounded-lg p-4 mb-4 max-h-96 overflow-y-auto">
          {combatLog.map((line, i) => (
            <p
              key={i}
              className={`text-sm mb-1 ${
                line.includes("VICTORY")
                  ? "text-green-700 font-bold text-lg"
                  : line.includes("DEFEAT")
                  ? "text-red-700 font-bold text-lg"
                  : "text-gray-700"
              }`}
            >
              {line}
            </p>
          ))}
        </div>

        {combatResult && (
          <Button
            onClick={() => endCombat(combatResult === "victory")}
            className={`w-full text-white ${
              combatResult === "victory"
                ? "bg-green-600 hover:bg-green-700"
                : "bg-gray-600 hover:bg-gray-700"
            }`}
            size="lg"
          >
            {combatResult === "victory" ? "Claim Victory" : "Retreat"}
          </Button>
        )}
      </div>
    </div>
  );
}
