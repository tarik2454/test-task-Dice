export interface GameResult {
  id: number;
  threshold: number;
  condition: "greater" | "less";
  result: number;
  won: boolean;
  timestamp: Date;
}

export type GameCondition = "greater" | "less";
