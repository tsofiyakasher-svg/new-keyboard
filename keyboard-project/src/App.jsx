import { useState } from "react";
import "./App.css";
import TypeHebrew from "./components/keyboard.jsx";
import FontBig from "./components/features.jsx";

function App() {
  return (
    <div>
      <TypeHebrew />
      <FontBig></FontBig>
    </div>
  );
}

export default App;
