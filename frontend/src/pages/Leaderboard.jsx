import { Link } from "react-router-dom";

function Leaderboard() {
  const leaderboardData =
    JSON.parse(localStorage.getItem("leaderboard")) || [];

  return (
    <div>
      <h1>Leaderboard</h1>

      {leaderboardData.length === 0 ? (
        <p>No scores yet.</p>
      ) : (
        <ol>
          {leaderboardData.map((player, index) => (
            <li key={index}>
              {player.name}: {player.score}
            </li>
          ))}
        </ol>
      )}

      <Link to="/">
        <button>Back Home</button>
      </Link>
    </div>
  );
}

export default Leaderboard;