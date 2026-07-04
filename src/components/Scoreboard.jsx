import '../styles/Scoreboard.css';

export default function Scoreboard({ score, bestScore }) {
  return (
    <div className="scoreboard">
      <div className="score-item">
        <span className="score-label">Score</span>
        <span className="score-value">{score}</span>
      </div>
      <div className="score-divider" />
      <div className="score-item">
        <span className="score-label">Best</span>
        <span className="score-value best">{bestScore}</span>
      </div>
    </div>
  );
}
