import { useEffect, useState } from "react";

export default function ScrollProgress() {
  const [scroll, setScroll] = useState(0);

  useEffect(() => {
    window.onscroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScroll((window.scrollY / total) * 100);
    };
  }, []);

  return (
    <div style={{ width: scroll + "%", height: "5px", background: "#4f46e5", position: "fixed", top: 0 }} />
  );
}