import { useState, useEffect } from 'react';
import Scoreboard from './components/Scoreboard';
import CardGrid from './components/CardGrid';
import GameOver from './components/GameOver';
import './styles/App.css';

const TOTAL_CARDS = 12;
const TOTAL_POKEMON = 151;

function getRandomIds(count, max) {
  const ids = new Set();
  while (ids.size < count) {
    ids.add(Math.floor(Math.random() * max) + 1);
  }
  return [...ids];
}

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function App() {
  const [pokemon, setPokemon] = useState([]);
  const [clickedIds, setClickedIds] = useState(new Set());
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  async function fetchPokemon() {
    setIsLoading(true);
    const ids = getRandomIds(TOTAL_CARDS, TOTAL_POKEMON);
    const results = await Promise.all(
      ids.map(id =>
        fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
          .then(res => res.json())
          .then(data => ({
            id: data.id,
            name: data.name,
            image: data.sprites.other['official-artwork'].front_default
              || data.sprites.front_default,
          }))
      )
    );
    setPokemon(shuffle(results));
    setIsLoading(false);
  }

  useEffect(() => {
    fetchPokemon();
  }, []);

  function handleCardClick(id) {
    if (clickedIds.has(id)) {
      // Already clicked — game over
      const newBest = Math.max(score, bestScore);
      setBestScore(newBest);
      setIsGameOver(true);
      return;
    }

    const newClickedIds = new Set(clickedIds);
    newClickedIds.add(id);
    const newScore = score + 1;

    setClickedIds(newClickedIds);
    setScore(newScore);

    // Win condition — all cards clicked without repeating
    if (newClickedIds.size === TOTAL_CARDS) {
      setBestScore(Math.max(newScore, bestScore));
      setIsGameOver(true);
      return;
    }

    // Shuffle after every successful click
    setPokemon(prev => shuffle(prev));
  }

  function handleRestart() {
    setClickedIds(new Set());
    setScore(0);
    setIsGameOver(false);
    fetchPokemon();
  }

  const hasWon = clickedIds.size === TOTAL_CARDS;

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">
          Pokémon Memory
          <span>Click each Pokémon only once!</span>
        </h1>
        <Scoreboard score={score} bestScore={bestScore} />
      </header>

      {hasWon && !isGameOver && (
        <div className="win-banner">You caught them all! 🎉</div>
      )}

      {isLoading
        ? <CardGrid pokemon={[]} onCardClick={() => {}} />
        : <CardGrid pokemon={pokemon} onCardClick={handleCardClick} />
      }

      {isGameOver && (
        <GameOver
          score={score}
          bestScore={bestScore}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
}
