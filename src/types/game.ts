export type GameScreen =
  | 'HOME'
  | 'TEAM_SETUP'
  | 'JOURNEY_MAP'
  | 'STATION'
  | 'VICTORY';

export type StationId = 1 | 2 | 3 | 4 | 5;

export interface Team {
  id: string;
  name: string;
  color: string;
  score: number;
  correctCount: number;
  wrongCount: number;
  bonusCount: number;
  badges: StationId[];
}

export interface StationMeta {
  id: StationId;
  shortTitle: string;
  title: string;
  topic: string;
  badgeName: string;
  badgeDesc: string;
  taskCount: number;
  color: string;
  mapX: number;
  mapY: number;
  regionLabel: string;
}

export interface SavedGameState {
  screen: GameScreen;
  teams: Team[];
  activeTeamIndex: number;
  autoRotateTurn: boolean;
  unlockedStations: StationId[];
  completedStations: StationId[];
  currentStationId: StationId;
  muted: boolean;
  stationProgress: Record<StationId, number>;
}
