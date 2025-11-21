import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Archive, ShieldCheck, Trophy } from "lucide-react";

interface GameOverDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  chests: number;
  chestLevel: number;
  onReset: () => void;
}

export default function GameOverDialog({ open, onOpenChange, chests, chestLevel, onReset }: GameOverDialogProps) {
  const handlePlayAgain = () => {
    onOpenChange(false);
    // Add a small delay to allow the dialog to close before resetting the board
    setTimeout(onReset, 150);
  }

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader className="items-center text-center">
          <Trophy className="h-16 w-16 text-accent mb-4" />
          <AlertDialogTitle className="text-3xl font-bold">Congratulations!</AlertDialogTitle>
          <AlertDialogDescription className="text-lg">
            You've found both keys and completed the quest.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="my-6 space-y-4 text-center">
            <h3 className="text-xl font-semibold">Final Reward</h3>
            <div className="flex justify-center items-center gap-8">
                <div className="flex flex-col items-center gap-2">
                    <Archive className="h-10 w-10 text-primary" />
                    <span className="text-2xl font-bold">{chests}</span>
                    <span className="text-sm text-muted-foreground">Chests</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                    <ShieldCheck className="h-10 w-10 text-primary" />
                    <span className="text-2xl font-bold">{chestLevel}</span>
                    <span className="text-sm text-muted-foreground">Level</span>
                </div>
            </div>
        </div>
        <AlertDialogFooter className="sm:justify-center">
          <AlertDialogAction onClick={handlePlayAgain} className="w-full sm:w-auto">
            Play Again
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
