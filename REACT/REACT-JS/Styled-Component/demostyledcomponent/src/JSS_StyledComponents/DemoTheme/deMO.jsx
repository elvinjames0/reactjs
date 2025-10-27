import React, { useState } from "react";
import styled, { ThemeProvider } from "styled-components";

export default function DeMO() {
  const [theme, setTheme] = useState(0);
  const DarkTheme = {
    background: "black",
    color: "white",
  };
  const LightTheme = {
    background: "white",
    color: "black",
  };
  const DivStyled = styled.div`
    background-color: ${(props) => props.theme.background};
    color: ${(props) => props.theme.color};
  `;

  return (
    <ThemeProvider theme={theme === 0 ? DarkTheme : LightTheme}>
      <DivStyled>hello world</DivStyled>
      <select
        onChange={(e) => {
          setTheme(e.target.value);
        }}
      >
        <option value="0">DarkTHeme</option>
        <option value="1">LightTheme</option>
      </select>
    </ThemeProvider>
  );
}
