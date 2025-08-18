import {
  CssBaseline,
  ThemeProvider as MuiThemeProvider,
  createTheme,
} from "@mui/material";
import React from "react";

const appTheme = createTheme({
  palette: {
    primary: {
      main: "#142c50",
    },
    secondary: {
      main: "#28569c",
    },
    background: {
      default: "#f6fff4",
      paper: "#ffffff",
    },
    text: {
      primary: "#000000",
      secondary: "#888888",
    },
    common: {
      white: "#ffffff",
      black: "#000000",
    },
    grey: {
      100: "#f6fff4",
      400: "#888888",
      500: "#6c91df",
      600: "#030f27",
    },
    info: {
      main: "#6c91df",
    },
    warning: {
      main: "#041b4b",
    },
    success: {
      main: "#0947cd",
    },
  },
  typography: {
    fontFamily: "Roboto, Helvetica, Arial, sans-serif",
    h1: {
      fontFamily: "Inter, Helvetica, Arial, sans-serif",
      fontSize: "96px",
      fontWeight: 700,
      letterSpacing: "0px",
      lineHeight: "normal",
    },
    h2: {
      fontFamily: "Kadwa, Helvetica, Arial, sans-serif",
      fontSize: "96px",
      fontWeight: 700,
      letterSpacing: "0px",
      lineHeight: "normal",
    },
    h3: {
      fontFamily: "Kadwa, Helvetica, Arial, sans-serif",
      fontSize: "64px",
      fontWeight: 700,
      letterSpacing: "0px",
      lineHeight: "normal",
    },
    h4: {
      fontFamily: "Kadwa, Helvetica, Arial, sans-serif",
      fontSize: "50px",
      fontWeight: 700,
      letterSpacing: "0px",
      lineHeight: "normal",
    },
    h5: {
      fontFamily: "Inter, Helvetica, Arial, sans-serif",
      fontSize: "48px",
      fontWeight: 600,
      letterSpacing: "0px",
      lineHeight: "24px",
    },
    h6: {
      fontFamily: "Inter, Helvetica, Arial, sans-serif",
      fontSize: "42px",
      fontWeight: 600,
      letterSpacing: "0px",
      lineHeight: "24px",
    },
    subtitle1: {
      fontFamily: "Inter, Helvetica, Arial, sans-serif",
      fontSize: "42px",
      fontWeight: 600,
      letterSpacing: "0px",
      lineHeight: "24px",
    },
    body1: {
      fontFamily: "Roboto, Helvetica, Arial, sans-serif",
      fontSize: "14px",
      fontWeight: 500,
      letterSpacing: "0.1px",
      lineHeight: "20px",
    },
    body2: {
      fontFamily: "Inter, Helvetica, Arial, sans-serif",
      fontSize: "14px",
      fontWeight: 500,
      letterSpacing: "0.1px",
      lineHeight: "20px",
    },
    button: {
      fontFamily: "Kadwa, Helvetica, Arial, sans-serif",
      fontSize: "64px",
      fontWeight: 700,
      letterSpacing: "0px",
      lineHeight: "normal",
      textTransform: "none",
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: "70px",
        },
      },
    },
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: "#f6fff4",
        },
      },
    },
  },
});

export const ThemeProvider = ({ children }) => {
  return (
    <MuiThemeProvider theme={appTheme}>
      <CssBaseline />
      {children}
    </MuiThemeProvider>
  );
};