import { Box, Typography } from "@mui/material";
import { diceGameStyles } from "@/styles/diceGameStyles";

interface BigNumberDisplayProps {
  value: number | null;
}

export const BigNumberDisplay = ({ value }: BigNumberDisplayProps) => {
  return (
    <Box sx={diceGameStyles.bigNumberBox}>
      <Typography sx={diceGameStyles.bigNumberText}>
        {value !== null ? value : "0"}
      </Typography>
    </Box>
  );
};
