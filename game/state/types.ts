export interface Location {
  id: string;
  name: string;
  description: string;
  x: number;
  y: number;
  type: "station" | "planet" | "outpost" | "depot" | "refinery";
  priceModifiers: Record<string, number>;
}

export interface Commodity {
  id: string;
  name: string;
  basePrice: number;
  volatility: number;
  description: string;
  unit: string;
}

export interface CargoItem {
  commodityId: string;
  quantity: number;
  purchasePrice: number;
}

export interface ShipComponents {
  hullIntegrity: number;
  engineIntegrity: number;
  lifeSupportIntegrity: number;
  fuel: number;
}

export interface TravelState {
  isTraveling: boolean;
  destination: string | null;
  startTime: number | null;
  endTime: number | null;
  progress: number;
}

export interface MarketPrice {
  commodityId: string;
  basePrice: number;
  currentPrice: number;
  supply: number;
  demand: number;
  trend: "up" | "down" | "stable";
}

export interface GameStats {
  totalDistance: number;
  totalTrades: number;
  totalProfit: number;
}

export interface GameState {
  // Core state
  isInitialized: boolean;
  credits: number;
  currentLocation: string;
  cargo: CargoItem[];
  cargoCapacity: number;

  // Ship components
  components: ShipComponents;

  // Travel
  travel: TravelState;

  // Market prices per location
  marketPrices: Record<string, MarketPrice[]>;

  // Stats
  stats: GameStats;

  // Last update timestamp
  lastUpdate: number;
}

export interface GameActions {
  // Initialization
  initGame: () => void;
  loadGame: (state: Partial<GameState>) => void;

  // Travel
  startTravel: (destinationId: string) => void;
  updateTravel: () => void;
  completeTravel: () => void;
  cancelTravel: () => void;

  // Trading
  buyCommodity: (commodityId: string, quantity: number) => boolean;
  sellCommodity: (commodityId: string, quantity: number) => boolean;

  // Ship maintenance
  refuel: (amount: number) => boolean;
  repair: (component: keyof ShipComponents, amount: number) => boolean;

  // Economy
  updateMarketPrices: () => void;

  // Time
  tick: (deltaTime: number) => void;

  // Utility
  getCargoQuantity: (commodityId: string) => number;
  getTotalCargoUsed: () => number;
  getAvailableCargoSpace: () => number;
  getCurrentMarketPrices: () => MarketPrice[];
}

export type GameStore = GameState & GameActions;
