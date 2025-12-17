import { SxProps, Theme } from "@mui/material";

export const diceGameStyles = {
  container: {
    py: "113px",
    maxWidth: "600px",
  } as SxProps<Theme>,

  paperBlock: {
    p: 0,
    borderRadius: 1,
    maxWidth: "320px",
    width: "100%",
    mx: "auto",
    mb: 4,
  } as SxProps<Theme>,

  bigNumberBox: {
    px: "82px",
    py: "44px",
    bgcolor: "#0000000A",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 1,
    mb: 4,
  } as SxProps<Theme>,

  bigNumberText: {
    fontFamily: "Roboto, sans-serif",
    fontSize: "96px",
    fontWeight: 300,
    lineHeight: 1.17,
    letterSpacing: "-0.016em",
  } as SxProps<Theme>,

  playButton: {
    mb: 2,
    py: 1,
    fontSize: "15px",
    fontWeight: 500,
    lineHeight: 1.73,
    letterSpacing: "0.031em",
    textTransform: "uppercase",
    borderRadius: 1,
    boxShadow: "none",
    "&:hover": {
      boxShadow: "none",
    },
  } as SxProps<Theme>,

  radioLabel: {
    "& .MuiTypography-root": {
      fontSize: "16px",
      lineHeight: 1.5,
      letterSpacing: "0.009em",
      fontWeight: 400,
    },
  } as SxProps<Theme>,

  sliderContainer: {
    width: "100%",
    px: 2,
    mb: 2,
  } as SxProps<Theme>,

  slider: {
    "& .MuiSlider-track": {
      backgroundColor: "#9C27B0",
      border: "none",
      height: 2,
    },
    "& .MuiSlider-rail": {
      backgroundColor: "#E1BEE7",
      opacity: 1,
      height: 2,
    },
    "& .MuiSlider-thumb": {
      backgroundColor: "#9C27B0",
      width: 12,
      height: 12,
      boxShadow: "0 0 0 8px rgba(156, 39, 176, 0.16)",
      "&:hover": {
        boxShadow: "0 0 0 8px rgba(156, 39, 176, 0.24)",
      },
      "&.Mui-focusVisible": {
        boxShadow: "0 0 0 8px rgba(156, 39, 176, 0.24)",
      },
    },
    "& .MuiSlider-mark": {
      backgroundColor: "#BA68C8",
      width: 2,
      height: 2,
      borderRadius: "50%",
      opacity: 1,
    },
    "& .MuiSlider-markActive": {
      backgroundColor: "#BA68C8",
      opacity: 1,
    },
    "& .MuiSlider-valueLabel": {
      backgroundColor: "#424242",
      color: "#FFFFFF",
      "&::before": {
        borderBottomColor: "#424242",
      },
    },
  } as SxProps<Theme>,

  snackbarPosition: {
    top: "16px",
    width: "100%",
    left: 0,
    right: 0,
    maxWidth: "600px",
    mx: "auto",
    borderRadius: 1,
    boxShadow: "none",
    position: "fixed",
    transform: "none",
  } as SxProps<Theme>,

  alert: {
    width: "100%",
    display: "flex",
    justifyContent: "flex-start",
    alignItems: "flex-start",
    "& .MuiAlert-icon": {
      fontSize: "22px",
    },
  } as SxProps<Theme>,

  historyPaper: {
    width: "100%",
    maxWidth: "600px",
    borderRadius: 1,
  } as SxProps<Theme>,

  tableHeader: {
    mb: 2,
    p: 2,
    fontWeight: 500,
    lineHeight: 1.71,
    letterSpacing: "0.007em",
  } as SxProps<Theme>,

  tableCell: {
    fontWeight: 400,
    fontSize: "14px",
    lineHeight: 1.43,
    letterSpacing: "0.012em",
  } as SxProps<Theme>,
};
