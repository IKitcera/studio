import type { Cell } from '@/lib/game-logic';
import GameCell from './GameCell';

interface GameBoardProps {
  grid: Cell[];
  onCellClick: (id: number) => void;
  disabled: boolean;
}

export default function GameBoard({ grid, onCellClick, disabled }: GameBoardProps) {
  return (
    <div className="grid grid-cols-4 grid-rows-3 gap-2 sm:gap-4 aspect-[4/3] p-4 bg-primary/5 rounded-lg shadow-inner">
      {grid.map(cell => (
        <GameCell key={cell.id} cell={cell} onCellClick={onCellClick} disabled={disabled || cell.revealed} />
      ))}
    </div>
  );
}
