"use client";

import { useState } from "react";
import { Container, Paper } from "@mui/material";
import { GameResult, GameCondition } from "@/types/game";
import { GameForm } from "@/components/GameForm";
import { GameResultDisplay } from "@/components/GameResultDisplay";
import { GameHistoryList } from "@/components/GameHistoryList";
import { BigNumberDisplay } from "@/components/BigNumberDisplay";
import { diceGameStyles } from "@/styles/diceGameStyles";

export const DiceGame = () => {
  const [threshold, setThreshold] = useState<number>(50);
  const [condition, setCondition] = useState<GameCondition>("greater");
  const [currentResult, setCurrentResult] = useState<number | null>(null);
  const [currentWon, setCurrentWon] = useState<boolean | null>(null);
  const [gameHistory, setGameHistory] = useState<GameResult[]>([]);
  const [isSnackbarOpen, setIsSnackbarOpen] = useState(false);

  const handleThresholdChange = (value: number) => {
    setThreshold(value);
    setCurrentResult(null);
  };

  const handleConditionChange = (value: GameCondition) => {
    setCondition(value);
    setCurrentResult(null);
  };

  const handlePlay = () => {
    setIsSnackbarOpen(false);

    const result = Math.floor(Math.random() * 100) + 1;

    const won =
      condition === "greater" ? result > threshold : result < threshold;

    setCurrentResult(result);
    setCurrentWon(won);

    setTimeout(() => {
      setIsSnackbarOpen(true);
    }, 100);

    const newGame: GameResult = {
      id: Date.now(),
      threshold,
      condition,
      result,
      won,
      timestamp: new Date(),
    };

    setGameHistory((prev) => {
      const updated = [newGame, ...prev];
      return updated.slice(0, 10);
    });
  };

  return (
    <Container maxWidth="sm" sx={diceGameStyles.container}>
      <Paper elevation={0} sx={diceGameStyles.paperBlock}>
        <BigNumberDisplay value={currentResult} />

        <GameForm
          threshold={threshold}
          onThresholdChange={handleThresholdChange}
          condition={condition}
          onConditionChange={handleConditionChange}
          onPlay={handlePlay}
        />
      </Paper>

      {gameHistory.length > 0 && <GameHistoryList history={gameHistory} />}

      {currentResult !== null && currentWon !== null && (
        <GameResultDisplay
          open={isSnackbarOpen}
          onClose={() => setIsSnackbarOpen(false)}
          result={currentResult}
          won={currentWon}
          condition={condition}
          threshold={threshold}
        />
      )}
    </Container>
  );
};
