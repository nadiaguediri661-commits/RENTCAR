import React from 'react';
import CarCard from './CarCard';
import '../App.css';

export default function Home({ cars = [] }) {
  return (
    <main className="home-container">
      <h2>Nos Véhicules Disponibles</h2>

      {cars.length === 0 ? (
        <p className="no-cars">Aucune voiture ne correspond à votre recherche.</p>
      ) : (
        <div className="cars-grid">
          {cars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      )}
    </main>
  );
}
