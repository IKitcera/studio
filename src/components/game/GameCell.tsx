import { cn } from '@/lib/utils';
import type { Cell, GameItem } from '@/lib/game-logic';
import { KeyRound, ArrowUp, Plus, ShieldQuestion } from 'lucide-react';

interface GameCellProps {
  cell: Cell;
  onCellClick: (id: number) => void;
  disabled: boolean;
}

const itemIcons: Record<GameItem, React.ReactNode> = {
  'key': <KeyRound className="h-8 w-8 sm:h-10 sm:w-10 text-accent-foreground" />,
  'improvement': (
    <div className="flex items-center justify-center">
      <Plus className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
      <span className="text-2xl sm:text-4xl font-bold text-primary">1</span>
    </div>
  ),
  'level-up': <ArrowUp className="h-8 w-8 sm:h-10 sm:w-10 text-secondary-foreground" />,
};

const itemColors: Record<GameItem, string> = {
    'key': 'bg-accent',
    'improvement': 'bg-primary/20',
    'level-up': 'bg-secondary',
}

export default function GameCell({ cell, onCellClick, disabled }: GameCellProps) {
  const handleClick = () => {
    if (!disabled) {
      onCellClick(cell.id);
    }
  };

  return (
    <div className="[perspective:1000px]">
        <button
          onClick={handleClick}
          disabled={disabled}
          className={cn(
            'relative w-full h-full rounded-lg shadow-md transition-transform duration-500 ease-in-out',
            '[transform-style:preserve-3d]',
            cell.revealed ? '[transform:rotateY(180deg)]' : '',
            'disabled:cursor-not-allowed'
          )}
          aria-label={`Cell ${cell.id + 1}`}
        >
          {/* Front of the card */}
          <div className="absolute inset-0 w-full h-full flex items-center justify-center bg-card hover:bg-card/90 rounded-lg [backface-visibility:hidden]">
            <ShieldQuestion className="h-10 w-10 text-muted-foreground" />
          </div>

          {/* Back of the card */}
          <div className={cn(
            "absolute inset-0 w-full h-full flex items-center justify-center rounded-lg [backface-visibility:hidden] [transform:rotateY(180deg)]",
            itemColors[cell.item]
            )}>
            {itemIcons[cell.item]}
          </div>
        </button>
    </div>
  );
}
