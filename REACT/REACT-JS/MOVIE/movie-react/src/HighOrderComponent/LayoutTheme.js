import React from "react";
import HeaderTheme from "../components/HeaderTheme/HeaderTheme";

export function LayoutTheme({ Component }) {
  return (
    <div>
      <HeaderTheme />
      <Component />
      <footer className=" h-20 bg-blue-500 w-full"></footer>
    </div>
  );
}
