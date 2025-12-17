import {
  Box,
  Button,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  Slider,
} from "@mui/material";
import { GameCondition } from "@/types/game";
import { diceGameStyles } from "@/styles/diceGameStyles";

interface GameFormProps {
  threshold: number;
  onThresholdChange: (value: number) => void;
  condition: GameCondition;
  onConditionChange: (value: GameCondition) => void;
  onPlay: () => void;
}

export const GameForm = ({
  threshold,
  onThresholdChange,
  condition,
  onConditionChange,
  onPlay,
}: GameFormProps) => {
  return (
    <Box>
      <Box display="flex" flexDirection="column" alignItems="center">
        <FormControl component="fieldset" sx={{ mb: 4 }}>
          <RadioGroup
            row
            value={condition}
            onChange={(e) => onConditionChange(e.target.value as GameCondition)}
          >
            <FormControlLabel
              value="less"
              control={<Radio color="primary" />}
              label="Under"
              sx={diceGameStyles.radioLabel}
            />
            <FormControlLabel
              value="greater"
              control={<Radio color="primary" />}
              label="Over"
              sx={diceGameStyles.radioLabel}
            />
          </RadioGroup>
        </FormControl>

        <Box sx={diceGameStyles.sliderContainer}>
          <Slider
            value={threshold}
            onChange={(_, newValue) => onThresholdChange(newValue as number)}
            min={0}
            max={100}
            valueLabelDisplay="on"
            color="primary"
            marks={[
              { value: 0 },
              { value: 20 },
              { value: 40 },
              { value: 60 },
              { value: 80 },
              { value: 100 },
            ]}
            step={1}
            sx={diceGameStyles.slider}
          />
          <Box
            display="flex"
            justifyContent="space-between"
            color="text.secondary"
            fontSize="0.75rem"
            mt={-1}
          >
            <span>0</span>
            <span>100</span>
          </Box>
        </Box>

        <Button
          variant="contained"
          size="large"
          onClick={onPlay}
          fullWidth
          color="primary"
          sx={diceGameStyles.playButton}
        >
          PLAY
        </Button>
      </Box>
    </Box>
  );
};
