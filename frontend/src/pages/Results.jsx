import { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";

function Results() {
  const location = useLocation();
  const navigate = useNavigate();

  const finalScore = location.state?.finalScore ?? 0;
  const [playerName, setPlayerName] = useState("");

  const saveScore = () => {
    if (playerName.trim() === "") {
      alert("Please type your name first.");
      return;
    }

    const newEntry = {
      name: playerName,
      score: finalScore,
    };

    const oldScores = JSON.parse(localStorage.getItem("leaderboard")) || [];

    const updatedScores = [...oldScores, newEntry].sort(
      (a, b) => b.score - a.score
    );

    localStorage.setItem("leaderboard", JSON.stringify(updatedScores));

    alert("Score saved!");
    navigate("/leaderboard");
  };

  return (
    <div>
      <h1>Results</h1>
      <h2>Game Complete!</h2>

      <p>Final Score: {finalScore}</p>

      <input
        type="text"
        placeholder="Enter your name"
        value={playerName}
        onChange={(event) => setPlayerName(event.target.value)}
      />

      <button onClick={saveScore}>Save Score</button>

      <Link to="/leaderboard">
        <button>View Leaderboard</button>
      </Link>

      <Link to="/game">
        <button>Play Again</button>
      </Link>

      <Link to="/">
        <button>Back Home</button>
      </Link>
    </div>
  );
}

export default Results;