import '../styles/GameOver.css';

export default function GameOver({ score, bestScore, onRestart }) {
  const isNewBest = score === bestScore && score > 0;
  return (
    <div className="game-over-overlay">
      <div className="game-over-card">
        <div className="game-over-icon">💥</div>
        <h2 className="game-over-title">You clicked the same Pokémon!</h2>
        {isNewBest && <p className="new-best">New best score!</p>}
        <p className="game-over-score">Score: <strong>{score}</strong></p>
        <button className="restart-btn" onClick={onRestart}>
          Play again
        </button>
      </div>
    </div>
  );
}
