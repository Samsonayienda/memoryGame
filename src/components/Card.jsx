import '../styles/Card.css';

export default function Card({ pokemon, onClick }) {
  return (
    <div className="card" onClick={() => onClick(pokemon.id)}>
      <div className="card-inner">
        <div className="card-image-wrapper">
          <img
            src={pokemon.image}
            alt={pokemon.name}
            className="card-image"
          />
        </div>
        <p className="card-name">{pokemon.name}</p>
        <div className="card-number">#{String(pokemon.id).padStart(3, '0')}</div>
      </div>
    </div>
  );
}
