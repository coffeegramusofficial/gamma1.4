import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

export type ResourceType = "money" | "science" | "culture" | "diplomacy" | "religion";

export interface Resources {
  money: number;
  science: number;
  culture: number;
  diplomacy: number;
  religion: number;
}

export type CityOwner = "player" | "independent1" | "independent2" | "empire" | "neutral";

export interface City {
  id: string;
  name: string;
  owner: CityOwner;
  position: { x: number; y: number };
  resources: Resources;
  improvements: Improvement[];
  baseProduction: Resources;
  isVillage: boolean;
}

export interface Improvement {
  id: string;
  name: string;
  description: string;
  bonusPerTurn: Partial<Resources>;
  icon: string;
}

export interface Card {
  id: string;
  name: string;
  description: string;
  type: "building" | "unit" | "special";
  cost: Partial<Resources>;
  effect: Partial<Resources> | "villagers_joining";
  icon: string;
}

export interface MilitaryUnit {
  id: string;
  name: string;
  attack: number;
  defense: number;
  owner: CityOwner;
}

export interface ArmyDeck {
  owner: CityOwner;
  units: MilitaryUnit[];
  totalAttack: number;
  totalDefense: number;
}

export type GamePhase = "menu" | "playing" | "diplomatic" | "combat" | "victory";

export interface DiplomaticAction {
  from: CityOwner;
  to: CityOwner;
  type: "declare_war" | "peace";
}

interface StrategyGameState {
  phase: GamePhase;
  turn: number;
  currentPlayer: CityOwner;
  cities: City[];
  playerCards: Map<CityOwner, Card[]>;
  deckRemaining: Card[];
  pendingCardChoices: Card[];
  awaitingCardSelection: boolean;
  playerArmyDeck: MilitaryUnit[];
  aiArmyDecks: Map<CityOwner, MilitaryUnit[]>;
  warStatus: Map<string, boolean>;
  selectedCity: City | null;
  diplomaticTarget: CityOwner | null;
  combatAttacker: CityOwner | null;
  combatDefender: City | null;
  
  initGame: () => void;
  nextTurn: () => void;
  selectCity: (city: City | null) => void;
  selectCard: (card: Card, cityId: string) => void;
  purchaseBuilding: (cityId: string, building: { id: string; name: string; description: string; cost: Partial<Resources>; effect: Partial<Resources>; icon: string }) => boolean;
  purchaseUnit: (cityId: string) => boolean;
  declareWar: (from: CityOwner, to: CityOwner) => void;
  attackCity: (attacker: CityOwner, targetCity: City) => void;
  endCombat: (attackerWon: boolean) => void;
  setPhase: (phase: GamePhase) => void;
  performAIActions: () => void;
}

const INITIAL_CITY_PRODUCTION: Resources = {
  money: 10,
  science: 5,
  culture: 3,
  diplomacy: 2,
  religion: 2,
};

const VILLAGE_PRODUCTION: Resources = {
  money: 5,
  science: 2,
  culture: 1,
  diplomacy: 1,
  religion: 1,
};

const CARD_LIBRARY: Card[] = [
  { id: "card_1", name: "Small Market", description: "+3 Money", type: "building", cost: {}, effect: { money: 3 }, icon: "market" },
  { id: "card_2", name: "Trade Post", description: "+4 Money", type: "building", cost: {}, effect: { money: 4 }, icon: "trade_post" },
  { id: "card_3", name: "Merchant Guild", description: "+5 Money", type: "building", cost: {}, effect: { money: 5 }, icon: "merchant_guild" },
  { id: "card_4", name: "Bank", description: "+6 Money", type: "building", cost: {}, effect: { money: 6 }, icon: "bank" },
  { id: "card_5", name: "Grand Bazaar", description: "+8 Money", type: "building", cost: {}, effect: { money: 8 }, icon: "grand_bazaar" },
  { id: "card_6", name: "Treasury", description: "+10 Money", type: "building", cost: {}, effect: { money: 10 }, icon: "treasury" },
  { id: "card_7", name: "Trading Company", description: "+12 Money", type: "building", cost: {}, effect: { money: 12 }, icon: "trading_company" },
  { id: "card_8", name: "Stock Exchange", description: "+15 Money", type: "building", cost: {}, effect: { money: 15 }, icon: "stock_exchange" },
  
  { id: "card_9", name: "School", description: "+3 Science", type: "building", cost: {}, effect: { science: 3 }, icon: "school" },
  { id: "card_10", name: "Library", description: "+4 Science", type: "building", cost: {}, effect: { science: 4 }, icon: "library" },
  { id: "card_11", name: "Academy", description: "+5 Science", type: "building", cost: {}, effect: { science: 5 }, icon: "academy" },
  { id: "card_12", name: "Observatory", description: "+6 Science", type: "building", cost: {}, effect: { science: 6 }, icon: "observatory" },
  { id: "card_13", name: "University", description: "+8 Science", type: "building", cost: {}, effect: { science: 8 }, icon: "university" },
  { id: "card_14", name: "Research Lab", description: "+10 Science", type: "building", cost: {}, effect: { science: 10 }, icon: "research_lab" },
  { id: "card_15", name: "Science Complex", description: "+12 Science", type: "building", cost: {}, effect: { science: 12 }, icon: "science_complex" },
  { id: "card_16", name: "Innovation Center", description: "+15 Science", type: "building", cost: {}, effect: { science: 15 }, icon: "innovation_center" },
  
  { id: "card_17", name: "Shrine", description: "+3 Culture", type: "building", cost: {}, effect: { culture: 3 }, icon: "shrine" },
  { id: "card_18", name: "Theater", description: "+4 Culture", type: "building", cost: {}, effect: { culture: 4 }, icon: "theater" },
  { id: "card_19", name: "Art Gallery", description: "+5 Culture", type: "building", cost: {}, effect: { culture: 5 }, icon: "art_gallery" },
  { id: "card_20", name: "Museum", description: "+6 Culture", type: "building", cost: {}, effect: { culture: 6 }, icon: "museum" },
  { id: "card_21", name: "Opera House", description: "+8 Culture", type: "building", cost: {}, effect: { culture: 8 }, icon: "opera_house" },
  { id: "card_22", name: "Cultural Center", description: "+10 Culture", type: "building", cost: {}, effect: { culture: 10 }, icon: "cultural_center" },
  { id: "card_23", name: "Grand Theater", description: "+12 Culture", type: "building", cost: {}, effect: { culture: 12 }, icon: "grand_theater" },
  { id: "card_24", name: "Wonder Monument", description: "+15 Culture", type: "building", cost: {}, effect: { culture: 15 }, icon: "wonder_monument" },
  
  { id: "card_25", name: "Meeting Hall", description: "+3 Diplomacy", type: "building", cost: {}, effect: { diplomacy: 3 }, icon: "meeting_hall" },
  { id: "card_26", name: "Council Chamber", description: "+4 Diplomacy", type: "building", cost: {}, effect: { diplomacy: 4 }, icon: "council_chamber" },
  { id: "card_27", name: "Embassy", description: "+5 Diplomacy", type: "building", cost: {}, effect: { diplomacy: 5 }, icon: "embassy" },
  { id: "card_28", name: "Consulate", description: "+6 Diplomacy", type: "building", cost: {}, effect: { diplomacy: 6 }, icon: "consulate" },
  { id: "card_29", name: "Diplomatic Quarter", description: "+8 Diplomacy", type: "building", cost: {}, effect: { diplomacy: 8 }, icon: "diplomatic_quarter" },
  { id: "card_30", name: "Peace Palace", description: "+10 Diplomacy", type: "building", cost: {}, effect: { diplomacy: 10 }, icon: "peace_palace" },
  { id: "card_31", name: "United Nations", description: "+12 Diplomacy", type: "building", cost: {}, effect: { diplomacy: 12 }, icon: "united_nations" },
  { id: "card_32", name: "World Forum", description: "+15 Diplomacy", type: "building", cost: {}, effect: { diplomacy: 15 }, icon: "world_forum" },
  
  { id: "card_33", name: "Prayer House", description: "+3 Religion", type: "building", cost: {}, effect: { religion: 3 }, icon: "prayer_house" },
  { id: "card_34", name: "Temple", description: "+4 Religion", type: "building", cost: {}, effect: { religion: 4 }, icon: "temple" },
  { id: "card_35", name: "Monastery", description: "+5 Religion", type: "building", cost: {}, effect: { religion: 5 }, icon: "monastery" },
  { id: "card_36", name: "Cathedral", description: "+6 Religion", type: "building", cost: {}, effect: { religion: 6 }, icon: "cathedral" },
  { id: "card_37", name: "Grand Temple", description: "+8 Religion", type: "building", cost: {}, effect: { religion: 8 }, icon: "grand_temple" },
  { id: "card_38", name: "Holy Site", description: "+10 Religion", type: "building", cost: {}, effect: { religion: 10 }, icon: "holy_site" },
  { id: "card_39", name: "Sacred Complex", description: "+12 Religion", type: "building", cost: {}, effect: { religion: 12 }, icon: "sacred_complex" },
  { id: "card_40", name: "Divine Monument", description: "+15 Religion", type: "building", cost: {}, effect: { religion: 15 }, icon: "divine_monument" },
  
  { id: "card_41", name: "Prosperity Boost", description: "+3 Money, +2 Culture", type: "building", cost: {}, effect: { money: 3, culture: 2 }, icon: "prosperity_boost" },
  { id: "card_42", name: "Knowledge Hub", description: "+3 Science, +2 Culture", type: "building", cost: {}, effect: { science: 3, culture: 2 }, icon: "knowledge_hub" },
  { id: "card_43", name: "Cultural Bloom", description: "+3 Culture, +2 Religion", type: "building", cost: {}, effect: { culture: 3, religion: 2 }, icon: "cultural_bloom" },
  { id: "card_44", name: "Trade Alliance", description: "+4 Money, +3 Diplomacy", type: "building", cost: {}, effect: { money: 4, diplomacy: 3 }, icon: "trade_alliance" },
  { id: "card_45", name: "Scientific Faith", description: "+4 Science, +3 Religion", type: "building", cost: {}, effect: { science: 4, religion: 3 }, icon: "scientific_faith" },
  { id: "card_46", name: "Diplomatic Culture", description: "+4 Diplomacy, +3 Culture", type: "building", cost: {}, effect: { diplomacy: 4, culture: 3 }, icon: "diplomatic_culture" },
  { id: "card_47", name: "Wealthy Arts", description: "+5 Money, +4 Culture", type: "building", cost: {}, effect: { money: 5, culture: 4 }, icon: "wealthy_arts" },
  { id: "card_48", name: "Research Grant", description: "+5 Science, +3 Money", type: "building", cost: {}, effect: { science: 5, money: 3 }, icon: "research_grant" },
  
  { id: "card_49", name: "Economic Growth", description: "+7 Money", type: "building", cost: {}, effect: { money: 7 }, icon: "economic_growth" },
  { id: "card_50", name: "Scientific Advance", description: "+7 Science", type: "building", cost: {}, effect: { science: 7 }, icon: "scientific_advance" },
  { id: "card_51", name: "Cultural Heritage", description: "+7 Culture", type: "building", cost: {}, effect: { culture: 7 }, icon: "cultural_heritage" },
  { id: "card_52", name: "Diplomatic Mission", description: "+7 Diplomacy", type: "building", cost: {}, effect: { diplomacy: 7 }, icon: "diplomatic_mission" },
  { id: "card_53", name: "Spiritual Awakening", description: "+7 Religion", type: "building", cost: {}, effect: { religion: 7 }, icon: "spiritual_awakening" },
  { id: "card_54", name: "Balanced Growth", description: "+2 to all resources", type: "building", cost: {}, effect: { money: 2, science: 2, culture: 2, diplomacy: 2, religion: 2 }, icon: "balanced_growth" },
  { id: "card_55", name: "Golden Age", description: "+3 to all resources", type: "building", cost: {}, effect: { money: 3, science: 3, culture: 3, diplomacy: 3, religion: 3 }, icon: "golden_age" },
  { id: "card_56", name: "Renaissance", description: "+4 to all resources", type: "building", cost: {}, effect: { money: 4, science: 4, culture: 4, diplomacy: 4, religion: 4 }, icon: "renaissance" },
  
  { id: "card_57", name: "Trade Hub", description: "+9 Money, +2 Diplomacy", type: "building", cost: {}, effect: { money: 9, diplomacy: 2 }, icon: "trade_hub" },
  { id: "card_58", name: "Think Tank", description: "+9 Science, +2 Money", type: "building", cost: {}, effect: { science: 9, money: 2 }, icon: "think_tank" },
  { id: "card_59", name: "Art District", description: "+9 Culture, +2 Money", type: "building", cost: {}, effect: { culture: 9, money: 2 }, icon: "art_district" },
  { id: "card_60", name: "Peaceful Pact", description: "+9 Diplomacy, +2 Culture", type: "building", cost: {}, effect: { diplomacy: 9, culture: 2 }, icon: "peaceful_pact" },
  { id: "card_61", name: "Sacred Order", description: "+9 Religion, +2 Diplomacy", type: "building", cost: {}, effect: { religion: 9, diplomacy: 2 }, icon: "sacred_order" },
  { id: "card_62", name: "Mega Project", description: "+6 to all resources", type: "building", cost: {}, effect: { money: 6, science: 6, culture: 6, diplomacy: 6, religion: 6 }, icon: "mega_project" },
  { id: "card_63", name: "Enlightenment", description: "+10 Science, +10 Culture", type: "building", cost: {}, effect: { science: 10, culture: 10 }, icon: "enlightenment" },
  { id: "card_64", name: "Harmony", description: "+8 Diplomacy, +8 Religion", type: "building", cost: {}, effect: { diplomacy: 8, religion: 8 }, icon: "harmony" },
];

const createInitialCities = (): City[] => {
  return [
    {
      id: "city_player",
      name: "Your Capital",
      owner: "player",
      position: { x: 200, y: 300 },
      resources: { money: 100, science: 50, culture: 30, diplomacy: 20, religion: 20 },
      improvements: [],
      baseProduction: { ...INITIAL_CITY_PRODUCTION },
      isVillage: false,
    },
    {
      id: "city_ind1",
      name: "Free City of Aria",
      owner: "independent1",
      position: { x: 500, y: 150 },
      resources: { money: 80, science: 40, culture: 25, diplomacy: 15, religion: 15 },
      improvements: [],
      baseProduction: { ...INITIAL_CITY_PRODUCTION },
      isVillage: false,
    },
    {
      id: "city_ind2",
      name: "Republic of Luna",
      owner: "independent2",
      position: { x: 700, y: 400 },
      resources: { money: 80, science: 40, culture: 25, diplomacy: 15, religion: 15 },
      improvements: [],
      baseProduction: { ...INITIAL_CITY_PRODUCTION },
      isVillage: false,
    },
    {
      id: "city_empire1",
      name: "Imperial City Prime",
      owner: "empire",
      position: { x: 900, y: 200 },
      resources: { money: 90, science: 45, culture: 30, diplomacy: 20, religion: 20 },
      improvements: [],
      baseProduction: { ...INITIAL_CITY_PRODUCTION },
      isVillage: false,
    },
    {
      id: "city_empire2",
      name: "Imperial City Beta",
      owner: "empire",
      position: { x: 1050, y: 350 },
      resources: { money: 90, science: 45, culture: 30, diplomacy: 20, religion: 20 },
      improvements: [],
      baseProduction: { ...INITIAL_CITY_PRODUCTION },
      isVillage: false,
    },
    {
      id: "village1",
      name: "Riverside Village",
      owner: "neutral",
      position: { x: 350, y: 500 },
      resources: { money: 30, science: 10, culture: 5, diplomacy: 5, religion: 5 },
      improvements: [],
      baseProduction: { ...VILLAGE_PRODUCTION },
      isVillage: true,
    },
    {
      id: "village2",
      name: "Mountain Village",
      owner: "neutral",
      position: { x: 650, y: 250 },
      resources: { money: 30, science: 10, culture: 5, diplomacy: 5, religion: 5 },
      improvements: [],
      baseProduction: { ...VILLAGE_PRODUCTION },
      isVillage: true,
    },
  ];
};

const shuffleDeck = (cards: Card[]): Card[] => {
  return [...cards].sort(() => Math.random() - 0.5);
};

const drawCardsFromDeck = (deck: Card[], count: number): { drawn: Card[]; remaining: Card[] } => {
  const drawn = deck.slice(0, count);
  const remaining = deck.slice(count);
  return { drawn, remaining };
};

export const useStrategyGame = create<StrategyGameState>()(
  subscribeWithSelector((set, get) => ({
    phase: "menu",
    turn: 1,
    currentPlayer: "player",
    cities: [],
    playerCards: new Map(),
    deckRemaining: [],
    pendingCardChoices: [],
    awaitingCardSelection: false,
    playerArmyDeck: [],
    aiArmyDecks: new Map(),
    warStatus: new Map(),
    selectedCity: null,
    diplomaticTarget: null,
    combatAttacker: null,
    combatDefender: null,

    initGame: () => {
      const cities = createInitialCities();
      const deck = shuffleDeck([...CARD_LIBRARY]);
      
      const { drawn: pendingCards, remaining } = drawCardsFromDeck(deck, 2);
      
      set({
        phase: "playing",
        turn: 1,
        currentPlayer: "player",
        cities,
        playerCards: new Map(),
        deckRemaining: remaining,
        pendingCardChoices: pendingCards,
        awaitingCardSelection: true,
        playerArmyDeck: [],
        aiArmyDecks: new Map(),
        warStatus: new Map(),
        selectedCity: null,
      });
    },

    nextTurn: () => {
      const { cities, turn, deckRemaining, currentPlayer } = get();
      
      const updatedCities = cities.map((city) => {
        const totalProduction = { ...city.baseProduction };
        
        city.improvements.forEach((improvement) => {
          Object.entries(improvement.bonusPerTurn).forEach(([resource, value]) => {
            totalProduction[resource as ResourceType] += value || 0;
          });
        });
        
        return {
          ...city,
          resources: {
            money: city.resources.money + totalProduction.money,
            science: city.resources.science + totalProduction.science,
            culture: city.resources.culture + totalProduction.culture,
            diplomacy: city.resources.diplomacy + totalProduction.diplomacy,
            religion: city.resources.religion + totalProduction.religion,
          },
        };
      });
      
      let deck = deckRemaining.length < 2 ? shuffleDeck([...CARD_LIBRARY]) : deckRemaining;
      
      const allOwners: CityOwner[] = ["player", "independent1", "independent2", "empire"];
      const currentIndex = allOwners.indexOf(currentPlayer);
      const nextPlayer = allOwners[(currentIndex + 1) % allOwners.length];
      const isNewTurn = nextPlayer === "player";
      
      const { drawn: pendingCards, remaining } = drawCardsFromDeck(deck, 2);
      
      set({
        cities: updatedCities,
        turn: isNewTurn ? turn + 1 : turn,
        currentPlayer: nextPlayer,
        deckRemaining: remaining,
        pendingCardChoices: pendingCards,
        awaitingCardSelection: true,
      });
      
      setTimeout(() => {
        if (nextPlayer !== "player") {
          get().performAIActions();
        }
      }, 500);
    },

    selectCity: (city) => set({ selectedCity: city }),
    
    selectCard: (card, cityId) => {
      const { pendingCardChoices, cities, deckRemaining, currentPlayer } = get();
      
      const city = cities.find((c) => c.id === cityId);
      if (!city || city.owner !== currentPlayer) return;
      
      const cardToReturn = pendingCardChoices.find(c => c.id !== card.id);
      const newDeck = cardToReturn ? [...deckRemaining, cardToReturn] : deckRemaining;
      
      const improvement: Improvement = {
        id: card.id + "_" + Date.now(),
        name: card.name,
        description: card.description,
        bonusPerTurn: card.effect as Partial<Resources>,
        icon: card.icon,
      };
      
      const updatedCities = cities.map((c) => {
        if (c.id === cityId) {
          return {
            ...c,
            improvements: [...c.improvements, improvement],
          };
        }
        return c;
      });
      
      set({
        cities: updatedCities,
        deckRemaining: newDeck,
        pendingCardChoices: [],
        awaitingCardSelection: false,
      });
    },

    purchaseBuilding: (cityId, building) => {
      const { cities } = get();
      const city = cities.find((c) => c.id === cityId);
      
      if (!city || city.owner !== "player") return false;
      
      const canAfford = Object.entries(building.cost).every(([resource, cost]) => {
        return city.resources[resource as ResourceType] >= (cost || 0);
      });
      
      if (!canAfford) return false;
      
      const improvement: Improvement = {
        id: building.id + "_" + Date.now(),
        name: building.name,
        description: building.description,
        bonusPerTurn: building.effect as Partial<Resources>,
        icon: building.icon,
      };
      
      const updatedCities = cities.map((c) => {
        if (c.id === cityId) {
          const newResources = { ...c.resources };
          Object.entries(building.cost).forEach(([resource, cost]) => {
            newResources[resource as ResourceType] -= cost || 0;
          });
          return {
            ...c,
            improvements: [...c.improvements, improvement],
            resources: newResources,
          };
        }
        return c;
      });
      
      set({ cities: updatedCities });
      return true;
    },

    purchaseUnit: (cityId) => {
      const { cities, playerArmyDeck } = get();
      const city = cities.find((c) => c.id === cityId);
      
      if (!city || city.owner !== "player") return false;
      if (playerArmyDeck.length >= 5) return false;
      
      const unitCost = 50;
      if (city.resources.money < unitCost) return false;
      
      const newUnit: MilitaryUnit = {
        id: "unit_" + Date.now() + Math.random(),
        name: "Warrior",
        attack: 10 + Math.floor(Math.random() * 5),
        defense: 8 + Math.floor(Math.random() * 5),
        owner: city.owner,
      };
      
      const updatedCities = cities.map((c) => {
        if (c.id === cityId) {
          return {
            ...c,
            resources: {
              ...c.resources,
              money: c.resources.money - unitCost,
            },
          };
        }
        return c;
      });
      
      set({
        cities: updatedCities,
        playerArmyDeck: [...playerArmyDeck, newUnit],
      });
      return true;
    },

    declareWar: (from, to) => {
      const { warStatus } = get();
      const warKey = `${from}_vs_${to}`;
      warStatus.set(warKey, true);
      set({ warStatus: new Map(warStatus) });
    },

    attackCity: (attacker, targetCity) => {
      set({
        phase: "combat",
        combatAttacker: attacker,
        combatDefender: targetCity,
      });
    },

    endCombat: (attackerWon) => {
      const { combatAttacker, combatDefender, cities } = get();
      
      if (attackerWon && combatDefender && combatAttacker) {
        const updatedCities = cities.map((c) => {
          if (c.id === combatDefender.id) {
            return { ...c, owner: combatAttacker };
          }
          return c;
        });
        
        set({
          cities: updatedCities,
          phase: "playing",
          combatAttacker: null,
          combatDefender: null,
        });
      } else {
        set({
          phase: "playing",
          combatAttacker: null,
          combatDefender: null,
        });
      }
    },

    setPhase: (phase) => set({ phase }),

    performAIActions: () => {
      const { cities, currentPlayer, awaitingCardSelection, pendingCardChoices } = get();
      
      if (currentPlayer === "player") return;
      
      if (awaitingCardSelection && pendingCardChoices.length === 2) {
        const ownerCities = cities.filter((c) => c.owner === currentPlayer);
        if (ownerCities.length === 0) return;
        
        const selectedCard = pendingCardChoices[Math.floor(Math.random() * 2)];
        const randomCity = ownerCities[Math.floor(Math.random() * ownerCities.length)];
        
        setTimeout(() => {
          get().selectCard(selectedCard, randomCity.id);
        }, 1000);
      }
    },
  }))
);
