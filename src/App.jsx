import { useState } from "react";
import ChoiceButton from "./ChoiceButton";
import Scoreboard from "./Scoreboard";
import RoundResult from "./RoundResult";
import './App.css';

const CHOICES = ["rock", "paper", "scissors"];
const BEATS = {
  rock: "scissors",
  paper: "rock",
  scissors: "paper",
};

function getCpuChoice() {
  const randomNumber = Math.floor(Math.random() * CHOICES.length);
  return CHOICES[randomNumber];
}

function decide(player, cpu) {
  if (player === cpu) return "draw";
  if (BEATS[player] === cpu) return "win";
  return "lose";
}

export default function App() {
  const [playerChoice, setPlayerChoice] = useState(null);
  const [cpuChoice, setCpuChoice] = useState(null);
  const [result, setResult] = useState(null); // "win" | "lose" | "draw"
  const [score, setScore] = useState({ player: 0, cpu: 0 });



  function handlePick(choice) {
    setPlayerChoice(choice);

    const cpu = getCpuChoice();
    setCpuChoice(cpu);

    const r = decide(choice, cpu);
    setResult(r);

    setScore((s) => ({
      player: s.player + (r === "win" ? 1 : 0),
      cpu: s.cpu + (r === "lose" ? 1 : 0),
    }));
  }

  function handleReset() {
    setPlayerChoice(null);
    setCpuChoice(null);
    setResult(null);
    setScore({ player: 0, cpu: 0 });
  }

  return (
    <div className="app">
      <Scoreboard score={score} />
      <RoundResult player={playerChoice} cpu={cpuChoice} result={result} />

      <div className="choices">
        {CHOICES.map((choice) => (
          <ChoiceButton
            key={choice}
            value={choice}
            onPick={handlePick}
          />
        ))}
      </div>

      <button className="reset-btn" onClick={handleReset}>
        Reset
      </button>

    </div>
  );
}
