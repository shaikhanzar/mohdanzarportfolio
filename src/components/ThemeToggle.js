import { useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(true);
  document.body.className = dark ? "dark" : "light";

  return (
    <button onClick={() => setDark(!dark)}>
      {dark ? "🌙" : "☀️"}
    </button>
  );
}