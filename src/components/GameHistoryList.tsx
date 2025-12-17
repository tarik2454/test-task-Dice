import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { GameResult } from "@/types/game";
import { diceGameStyles } from "@/styles/diceGameStyles";

interface GameHistoryListProps {
  history: GameResult[];
}

export const GameHistoryList = ({ history }: GameHistoryListProps) => {
  return (
    <TableContainer
      component={Paper}
      elevation={0}
      sx={diceGameStyles.historyPaper}
    >
      <Table size="small" sx={{ tableLayout: "fixed" }}>
        <TableHead>
          <TableRow>
            <TableCell sx={{ ...diceGameStyles.tableHeader, width: "33.33%" }}>
              Time
            </TableCell>
            <TableCell sx={{ ...diceGameStyles.tableHeader, width: "33.33%" }}>
              Guess
            </TableCell>
            <TableCell sx={{ ...diceGameStyles.tableHeader, width: "33.33%" }}>
              Result
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {history.map((game) => (
            <TableRow
              key={game.id}
              sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
            >
              <TableCell
                component="th"
                scope="row"
                sx={diceGameStyles.tableCell}
              >
                {new Date(game.timestamp).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                  second: "2-digit",
                })}
              </TableCell>
              <TableCell sx={diceGameStyles.tableCell}>
                {game.condition === "greater" ? "Over" : "Under"}{" "}
                {game.threshold}
              </TableCell>
              <TableCell
                sx={{
                  ...diceGameStyles.tableCell,
                  color: game.won ? "#1B5E20" : "#C62828",
                }}
              >
                {game.result}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
