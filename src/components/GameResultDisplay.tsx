import { Snackbar, Alert, Typography } from "@mui/material";
import { GameCondition } from "@/types/game";
import { diceGameStyles } from "@/styles/diceGameStyles";

interface GameResultDisplayProps {
  open: boolean;
  onClose: () => void;
  result: number;
  won: boolean;
  condition: GameCondition;
  threshold: number;
}

export const GameResultDisplay = ({
  open,
  onClose,
  result,
  won,
  condition,
  threshold,
}: GameResultDisplayProps) => {
  return (
    <Snackbar
      open={open}
      autoHideDuration={2000}
      onClose={onClose}
      anchorOrigin={{ vertical: "top", horizontal: "center" }}
      sx={diceGameStyles.snackbarPosition}
    >
      <Alert
        severity={won ? "success" : "error"}
        variant="filled"
        sx={diceGameStyles.alert}
      >
        <Typography variant="body1">{won ? "You won" : "You lost"}</Typography>
        {!won && (
          <Typography variant="body2">
            Number was {result} ({condition === "greater" ? ">" : "<"}{" "}
            {threshold})
          </Typography>
        )}
        {won && <Typography variant="body2">Number was {result}</Typography>}
      </Alert>
    </Snackbar>
  );
};
