import { Link } from "react-router-dom";
import characterImage from "../assets/character.jpg";
import homeBackground from "../assets/homescreen.webp";
import "../styles/Home.css";

function Home() {
  return (
    <div className="home-page" style={{ backgroundImage: `url(${homeBackground})` }}>
      <div className="home-content">
        <h1>Scenario Survival</h1>
        <p>Make quick decisions and survive each scenario.</p>

        <div className="character-section">
          <Link to="/game">
            <button>Start Game</button>
          </Link>

          <img src={characterImage} alt="Character" className="character" />

          <Link to="/leaderboard">
            <button>View Leaderboard</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;