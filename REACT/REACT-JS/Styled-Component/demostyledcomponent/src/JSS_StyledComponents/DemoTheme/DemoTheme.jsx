import React, { useState } from "react";
import styled, { ThemeProvider } from "styled-components";

export const DemoTheme = () => {
  const [theme, setTheme] = useState(1);
  const DarkTheme = {
    background: "black",
    color: "white",
  };
  const LightTheme = {
    background: "yellow",
    color: "red",
  };
  const DivStyled = styled.div`
    background-color: ${(props) => props.theme.background};
    color: ${(props) => props.theme.color};
    padding: 20%;
  `;
  return (
    <ThemeProvider theme={theme == 1 ? DarkTheme : LightTheme}>
      <DivStyled>Hello world</DivStyled>

      <select
        onChange={(e) => {
          setTheme(e.target.value);
        }}
      >
        <option value="1">DarkTheme</option>
        <option value="0">LightTheme</option>
      </select>
    </ThemeProvider>
  );
};
