import { Link } from "react-router-dom";
import "../styles/Home.css";

function Home() {
  return (
    <div className="home-page">
      <div className="home-card">
        <h1>Scenario Survival</h1>
        <p>Make quick decisions and survive each scenario.</p>

        <div className="character">🧍🏽‍♀️</div>

        <div className="button-group">
          <Link to="/game">
            <button>Start Game</button>
          </Link>

          <Link to="/leaderboard">
            <button>View Leaderboard</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;