import axios from "axios";
import { useEffect, useState } from "react";

export default function GithubStats() {
  const [data, setData] = useState({});

  useEffect(() => {
    axios.get("https://api.github.com/users/shaikhanzar")
      .then(res => setData(res.data));
  }, []);

  return (
    <section className="section">
      <h2>GitHub Stats</h2>
      <div className="grid">
        <div className="card">Repos: {data.public_repos}</div>
        <div className="card">Followers: {data.followers}</div>
        <div className="card">Following: {data.following}</div>
      </div>
    </section>
  );
}