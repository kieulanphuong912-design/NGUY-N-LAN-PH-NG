/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { GameHudBar } from './components/GameHudBar';
import { HomeScreen } from './components/HomeScreen';
import { JourneyMapScreen } from './components/JourneyMapScreen';
import { StationCompleteCard } from './components/StationCompleteCard';
import { Station1Location } from './components/stations/Station1Location';
import { Station2Relief } from './components/stations/Station2Relief';
import { Station3Climate } from './components/stations/Station3Climate';
import { Station4Rivers } from './components/stations/Station4Rivers';
import { Station5Environments } from './components/stations/Station5Environments';
import { TeamSetupScreen } from './components/TeamSetupScreen';
import { VictoryScreen } from './components/VictoryScreen';
import { DEFAULT_TEAM_NAMES, STATIONS, TEAM_COLORS } from './data/gameContent';
import { GameScreen, SavedGameState, StationId, Team } from './types/game';
import {
  playBonusSound,
  playClickSound,
  playCorrectSound,
  playUnlockSound,
  playVictorySound,
  playWrongSound,
} from './utils/sound';

const STORAGE_KEY = 'africa_explorer_game_v1';

function createInitialTeams(): Team[] {
  return DEFAULT_TEAM_NAMES.slice(0, 4).map((name, i) => ({
    id: `team-${i + 1}`,
    name,
    color: TEAM_COLORS[i],
    score: 0,
    correctCount: 0,
    wrongCount: 0,
    bonusCount: 0,
    badges: [],
  }));
}

function loadSavedState(): SavedGameState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SavedGameState;
    if (!Array.isArray(parsed.teams) || parsed.teams.length < 2) return null;
    return parsed;
  } catch {
    return null;
  }
}

export default function App() {
  const [savedExists, setSavedExists] = useState<boolean>(() => Boolean(loadSavedState()));
  const [screen, setScreen] = useState<GameScreen>('HOME');
  const [teams, setTeams] = useState<Team[]>(createInitialTeams);
  const [activeTeamIndex, setActiveTeamIndex] = useState(0);
  const [autoRotateTurn, setAutoRotateTurn] = useState(true);
  const [unlockedStations, setUnlockedStations] = useState<StationId[]>([1]);
  const [completedStations, setCompletedStations] = useState<StationId[]>([]);
  const [currentStationId, setCurrentStationId] = useState<StationId>(1);
  const [justCompletedStation, setJustCompletedStation] = useState<StationId | null>(null);
  const [muted, setMuted] = useState(false);

  // Persist active game progress in localStorage (safe classroom refresh recovery)
  useEffect(() => {
    if (screen === 'HOME' || screen === 'TEAM_SETUP') return;
    const payload: SavedGameState = {
      screen,
      teams,
      activeTeamIndex,
      autoRotateTurn,
      unlockedStations,
      completedStations,
      currentStationId,
      muted,
      stationProgress: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      setSavedExists(true);
    } catch {
      // ignore quota errors
    }
  }, [
    screen,
    teams,
    activeTeamIndex,
    autoRotateTurn,
    unlockedStations,
    completedStations,
    currentStationId,
    muted,
  ]);

  const handleResume = useCallback(() => {
    const saved = loadSavedState();
    if (!saved) {
      setScreen('TEAM_SETUP');
      return;
    }
    setTeams(saved.teams);
    setActiveTeamIndex(Math.min(saved.activeTeamIndex, saved.teams.length - 1));
    setAutoRotateTurn(saved.autoRotateTurn);
    setUnlockedStations(saved.unlockedStations);
    setCompletedStations(saved.completedStations);
    setCurrentStationId(saved.currentStationId);
    setMuted(saved.muted);
    setJustCompletedStation(null);
    setScreen(saved.screen === 'VICTORY' ? 'VICTORY' : 'JOURNEY_MAP');
    playClickSound(saved.muted);
  }, []);

  const handleStartNewGame = useCallback(
    (newTeams: Team[]) => {
      setTeams(newTeams);
      setActiveTeamIndex(0);
      setUnlockedStations([1]);
      setCompletedStations([]);
      setCurrentStationId(1);
      setJustCompletedStation(null);
      setScreen('JOURNEY_MAP');
      playUnlockSound(muted);
    },
    [muted]
  );

  const handleScore = useCallback(
    (points: number, isCorrect: boolean) => {
      setTeams((prev) =>
        prev.map((team, idx) => {
          if (idx !== activeTeamIndex) return team;
          return {
            ...team,
            score: team.score + (isCorrect ? points : 0),
            correctCount: team.correctCount + (isCorrect ? 1 : 0),
            wrongCount: team.wrongCount + (isCorrect ? 0 : 1),
          };
        })
      );

      if (isCorrect) {
        playCorrectSound(muted);
        if (autoRotateTurn && teams.length > 1) {
          setActiveTeamIndex((prev) => (prev + 1) % teams.length);
        }
      } else {
        playWrongSound(muted);
      }
    },
    [activeTeamIndex, autoRotateTurn, muted, teams.length]
  );

  const handleAwardBonus = useCallback(
    (teamIndex: number, points: number) => {
      setTeams((prev) =>
        prev.map((team, idx) =>
          idx === teamIndex
            ? {
                ...team,
                score: team.score + points,
                bonusCount: team.bonusCount + points,
              }
            : team
        )
      );
      playBonusSound(muted);
    },
    [muted]
  );

  const handleCompleteStation = useCallback(
    (stationId: StationId) => {
      setCompletedStations((prev) =>
        prev.includes(stationId) ? prev : [...prev, stationId]
      );
      setTeams((prev) =>
        prev.map((t) =>
          t.badges.includes(stationId)
            ? t
            : { ...t, badges: [...t.badges, stationId] }
        )
      );
      if (stationId < 5) {
        const nextId = (stationId + 1) as StationId;
        setUnlockedStations((prev) => (prev.includes(nextId) ? prev : [...prev, nextId]));
        playUnlockSound(muted);
      } else {
        playVictorySound(muted);
      }
      setJustCompletedStation(stationId);
    },
    [muted]
  );

  const handleEnterStation = useCallback(
    (stationId: StationId) => {
      if (!unlockedStations.includes(stationId)) return;
      playClickSound(muted);
      setCurrentStationId(stationId);
      setJustCompletedStation(null);
      setScreen('STATION');
    },
    [muted, unlockedStations]
  );

  const handleResetGame = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setSavedExists(false);
    setJustCompletedStation(null);
    setScreen('TEAM_SETUP');
  }, []);

  if (screen === 'HOME') {
    return (
      <HomeScreen
        hasSavedGame={savedExists}
        muted={muted}
        onToggleMute={() => setMuted((m) => !m)}
        onStartNew={() => {
          playClickSound(muted);
          setScreen('TEAM_SETUP');
        }}
        onResume={handleResume}
      />
    );
  }

  if (screen === 'TEAM_SETUP') {
    return (
      <TeamSetupScreen
        onBack={() => setScreen('HOME')}
        onStartGame={handleStartNewGame}
      />
    );
  }

  if (screen === 'VICTORY') {
    return (
      <VictoryScreen
        teams={teams}
        onBackToMap={() => setScreen('JOURNEY_MAP')}
        onPlayAgain={handleResetGame}
      />
    );
  }

  const currentStationMeta = STATIONS.find((s) => s.id === currentStationId);

  return (
    <div className="min-h-screen bg-[#F4F7FA] flex flex-col">
      <GameHudBar
        teams={teams}
        activeTeamIndex={activeTeamIndex}
        autoRotateTurn={autoRotateTurn}
        completedStations={completedStations}
        muted={muted}
        inStation={screen === 'STATION'}
        currentStationTitle={screen === 'STATION' ? currentStationMeta?.title : undefined}
        onSelectTeam={(idx) => {
          playClickSound(muted);
          setActiveTeamIndex(idx);
        }}
        onToggleAutoRotate={() => setAutoRotateTurn((v) => !v)}
        onAwardBonus={handleAwardBonus}
        onToggleMute={() => setMuted((m) => !m)}
        onBackToMap={() => {
          playClickSound(muted);
          setJustCompletedStation(null);
          setScreen('JOURNEY_MAP');
        }}
        onResetGame={handleResetGame}
      />

      {screen === 'JOURNEY_MAP' && (
        <JourneyMapScreen
          teams={teams}
          unlockedStations={unlockedStations}
          completedStations={completedStations}
          onEnterStation={handleEnterStation}
          onViewVictory={() => {
            playVictorySound(muted);
            setScreen('VICTORY');
          }}
        />
      )}

      {screen === 'STATION' && justCompletedStation && (
        <div className="px-4 flex-1 flex items-center justify-center">
          <StationCompleteCard
            stationId={justCompletedStation}
            onBackToMap={() => {
              setJustCompletedStation(null);
              setScreen('JOURNEY_MAP');
            }}
            onGoNext={() => {
              if (justCompletedStation < 5) {
                const nextId = (justCompletedStation + 1) as StationId;
                setJustCompletedStation(null);
                setCurrentStationId(nextId);
              }
            }}
            onViewVictory={() => {
              setJustCompletedStation(null);
              playVictorySound(muted);
              setScreen('VICTORY');
            }}
          />
        </div>
      )}

      {screen === 'STATION' && !justCompletedStation && (
        <>
          {currentStationId === 1 && (
            <Station1Location
              key="station-1"
              onScore={handleScore}
              onComplete={() => handleCompleteStation(1)}
            />
          )}
          {currentStationId === 2 && (
            <Station2Relief
              key="station-2"
              onScore={handleScore}
              onComplete={() => handleCompleteStation(2)}
            />
          )}
          {currentStationId === 3 && (
            <Station3Climate
              key="station-3"
              teams={teams}
              onScore={handleScore}
              onAwardBonus={handleAwardBonus}
              onComplete={() => handleCompleteStation(3)}
            />
          )}
          {currentStationId === 4 && (
            <Station4Rivers
              key="station-4"
              onScore={handleScore}
              onComplete={() => handleCompleteStation(4)}
            />
          )}
          {currentStationId === 5 && (
            <Station5Environments
              key="station-5"
              onScore={handleScore}
              onComplete={() => handleCompleteStation(5)}
            />
          )}
        </>
      )}
    </div>
  );
}
