"use client";
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Archive, KeyRound, ShieldCheck, ArrowUp } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

interface GameStatusProps {
  chests: number;
  chestLevel: number;
  keysFound: number;
  levelUpProgress: number;
  levelUpsPerLevel: number;
}

export default function GameStatus({ chests, chestLevel, keysFound, levelUpProgress, levelUpsPerLevel }: GameStatusProps) {
  const progressPercentage = (levelUpProgress / levelUpsPerLevel) * 100;
  
  const [animateChests, setAnimateChests] = useState(false);
  const [animateLevel, setAnimateLevel] = useState(false);

  useEffect(() => {
    if (chests > 1) {
        setAnimateChests(true);
        const timer = setTimeout(() => setAnimateChests(false), 300);
        return () => clearTimeout(timer);
    }
  }, [chests]);

  useEffect(() => {
    if (chestLevel > 1) {
        setAnimateLevel(true);
        const timer = setTimeout(() => setAnimateLevel(false), 300);
        return () => clearTimeout(timer);
    }
  }, [chestLevel]);

  return (
    <Card className="shadow-lg w-full">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-primary">Your Reward</CardTitle>
        <CardDescription>Collect items to improve your final reward.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center space-x-4">
          <div className="p-3 bg-accent/20 rounded-lg">
            <Archive className="h-8 w-8 text-accent-foreground" />
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">Chests</p>
            <p className={cn("text-2xl font-bold transition-transform duration-300", animateChests ? "scale-125" : "scale-100")}>{chests}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="p-3 bg-primary/10 rounded-lg">
            <ShieldCheck className="h-8 w-8 text-primary" />
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">Chest Level</p>
            <p className={cn("text-2xl font-bold transition-transform duration-300", animateLevel ? "scale-125" : "scale-100")}>{chestLevel}</p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="p-3 bg-secondary rounded-lg">
             <KeyRound className="h-8 w-8 text-secondary-foreground" />
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">Keys Found</p>
            <p className="text-2xl font-bold">{keysFound} / 2</p>
          </div>
        </div>

        <div>
          <p className="text-sm font-medium text-muted-foreground mb-2 flex items-center gap-1">
            <ArrowUp className="h-4 w-4" />
            Level Up Progress
          </p>
          <Progress value={progressPercentage} className="h-2" />
          <p className="text-xs text-right text-muted-foreground mt-1">{levelUpProgress} / {levelUpsPerLevel}</p>
        </div>
      </CardContent>
    </Card>
  );
}
