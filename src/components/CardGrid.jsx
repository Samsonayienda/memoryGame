import Card from './Card';
import '../styles/CardGrid.css';

export default function CardGrid({ pokemon, onCardClick }) {
  if (pokemon.length === 0) {
    return <div className="loading">Loading Pokémon...</div>;
  }

  return (
    <div className="card-grid">
      {pokemon.map(p => (
        <Card key={p.id} pokemon={p} onClick={onCardClick} />
      ))}
    </div>
  );
}
