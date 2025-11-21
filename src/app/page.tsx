"use client";

import { useState, useEffect, useCallback } from 'react';
import { generateGrid, type Cell } from '@/lib/game-logic';
import GameBoard from '@/components/game/GameBoard';
import GameStatus from '@/components/game/GameStatus';
import GameOverDialog from '@/components/game/GameOverDialog';
import { Button } from '@/components/ui/button';
import { KeyRound } from 'lucide-react';
import { Toaster } from '@/components/ui/toaster';
import { useToast } from '@/hooks/use-toast';

const INITIAL_CHESTS = 1;
const INITIAL_CHEST_LEVEL = 1;
const LEVEL_UPS_PER_LEVEL = 2;

export default function Home() {
  const [grid, setGrid] = useState<Cell[]>([]);
  const [chests, setChests] = useState(INITIAL_CHESTS);
  const [chestLevel, setChestLevel] = useState(INITIAL_CHEST_LEVEL);
  const [keysFound, setKeysFound] = useState(0);
  const [levelUpProgress, setLevelUpProgress] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isClient, setIsClient] = useState(false);

  const { toast } = useToast();

  const initializeGame = useCallback(() => {
    setGrid(generateGrid());
    setChests(INITIAL_CHESTS);
    setChestLevel(INITIAL_CHEST_LEVEL);
    setKeysFound(0);
    setLevelUpProgress(0);
    setIsGameOver(false);
  }, []);
  
  useEffect(() => {
    setIsClient(true);
    initializeGame();
  }, [initializeGame]);
  
  const handleCellClick = (id: number) => {
    if (isGameOver) return;

    const newGrid = [...grid];
    const cell = newGrid.find(c => c.id === id);

    if (cell && !cell.revealed) {
      cell.revealed = true;
      setGrid(newGrid);

      setTimeout(() => {
        switch (cell.item) {
          case 'key':
            setKeysFound(prev => {
              const newKeysFound = prev + 1;
               toast({ title: 'Key found!', description: `${2 - newKeysFound} more to go.` });
              if (newKeysFound === 2) {
                setTimeout(() => setIsGameOver(true), 500);
              }
              return newKeysFound;
            });
            break;
          case 'improvement':
            setChests(prev => prev + 1);
            toast({ title: 'Chest Added!', description: 'You found a +1!' });
            break;
          case 'level-up':
            setLevelUpProgress(prev => {
              const newProgress = prev + 1;
              if (newProgress === LEVEL_UPS_PER_LEVEL) {
                const newLevel = chestLevel + 1;
                setChestLevel(level => newLevel);
                toast({ title: 'Chest Level Up!', description: `Your chests are now level ${newLevel}!` });
                return 0;
              }
              toast({ title: 'Level up progress...', description: `${LEVEL_UPS_PER_LEVEL - newProgress} more '↑' needed to level up.` });
              return newProgress;
            });
            break;
        }
      }, 300);
    }
  };

  if (!isClient) {
    return null;
  }

  return (
    <>
      <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4 sm:p-8 md:p-12 font-body">
        <div className="w-full max-w-4xl mx-auto">
          <header className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-primary font-headline tracking-tight flex items-center justify-center gap-3">
              <KeyRound className="w-10 h-10 text-accent" />
              Key Quest
            </h1>
            <p className="text-muted-foreground mt-2 text-lg">Find the 2 keys to win. Improve your reward along the way!</p>
          </header>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-1 w-full">
              <GameStatus 
                chests={chests}
                chestLevel={chestLevel}
                keysFound={keysFound}
                levelUpProgress={levelUpProgress}
                levelUpsPerLevel={LEVEL_UPS_PER_LEVEL}
              />
            </div>
            <div className="lg:col-span-2 w-full">
              <GameBoard grid={grid} onCellClick={handleCellClick} disabled={isGameOver} />
            </div>
          </div>

          <footer className="text-center mt-8">
            <Button onClick={initializeGame} variant="outline">
              Restart Game
            </Button>
          </footer>
        </div>
        
        <GameOverDialog 
          open={isGameOver}
          onOpenChange={setIsGameOver}
          chests={chests}
          chestLevel={chestLevel}
          onReset={initializeGame}
        />
      </main>
      <Toaster />
    </>
  );
}
