import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Timer from "../components/Timer";
import ChoiceButton from "../components/ChoiceButton";
import ScoreDisplay from "../components/ScoreDisplay";
import bgImage from "../assets/background.jpg";

const scenarios = [
  {
    question: "You wake up alone in the woods. What do you do first?",
    choices: [
      { text: "Look for a water source", score: 100 },
      { text: "Start walking randomly", score: -20 },
      { text: "Climb a tree to look around", score: 70 },
      { text: "Panic and scream", score: -50 },
    ],
  },
  {
    question: "It’s getting dark and cold. What’s your move?",
    choices: [
      { text: "Build a shelter", score: 100 },
      { text: "Keep walking", score: -30 },
      { text: "Lay on the ground and rest", score: -40 },
      { text: "Climb a tree to sleep", score: 50 },
    ],
  },
  {
    question: "You hear an animal nearby. What do you do?",
    choices: [
      { text: "Stay still and quiet", score: 100 },
      { text: "Run away loudly", score: -30 },
      { text: "Throw something at it", score: -50 },
      { text: "Slowly back away", score: 70 },
    ],
  },
  {
    question: "You’re thirsty and find a stream. What do you do?",
    choices: [
      { text: "Boil the water first", score: 100 },
      { text: "Drink immediately", score: -30 },
      { text: "Follow the stream downstream", score: 70 },
      { text: "Ignore it and keep walking", score: -20 },
    ],
  },
  {
    question: "You find berries on a bush. What do you do?",
    choices: [
      { text: "Test a small amount first", score: 70 },
      { text: "Eat a lot immediately", score: -50 },
      { text: "Avoid them completely", score: 50 },
      { text: "Research/identify before eating", score: 100 },
    ],
  },
  {
    question: "You see smoke in the distance. What do you do?",
    choices: [
      { text: "Carefully move toward it", score: 100 },
      { text: "Ignore it", score: -20 },
      { text: "Run toward it quickly", score: -30 },
      { text: "Hide and observe first", score: 70 },
    ],
  },
];

function Game() {
  const navigate = useNavigate();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);

  const currentScenario = scenarios[currentIndex];

  // TIMER LOGIC
  useEffect(() => {
    if (timeLeft === 0) {
      handleTimeOut();
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft]);

  const goToNextScenario = (newScore) => {
    if (currentIndex === scenarios.length - 1) {
      navigate("/results", {
        state: { finalScore: newScore },
      });
    } else {
      setCurrentIndex(currentIndex + 1);
      setTimeLeft(15);
    }
  };

  const handleChoice = (choice) => {
    const timeBonus = timeLeft;
    const newScore = score + choice.score + timeBonus;

    setScore(newScore);
    goToNextScenario(newScore);
  };

  const handleTimeOut = () => {
    const newScore = score - 25;
    setScore(newScore);
    goToNextScenario(newScore);
  };

  return (
    <div
      className="game-page"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
      }}
    >
      <div className="game-card">
        <div className="game-header">
          <h1>Scenario Survival</h1>

          <h2>
            Scenario {currentIndex + 1} of {scenarios.length}
          </h2>
        </div>

        <ScoreDisplay score={score} />
        <Timer timeLeft={timeLeft} />

        <h2>{currentScenario.question}</h2>

        <div className="choice-grid">
          {currentScenario.choices.map((choice, index) => (
            <ChoiceButton
              key={index}
              choice={choice}
              onChoose={handleChoice}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Game;