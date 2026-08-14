import React from 'react'
import { useNavigate } from 'react-router-dom';
import '../App.css'; 

export default function CarCard({ car }) {
  const navigate = useNavigate();

  const handleReserve = () => {
    const token = localStorage.getItem('token');
    if (token) {     
      navigate('/cars/'+car.id);
    } else {    
      navigate('/login');
    }
  };

  return (
    <div className="car-card">
      <img src={car.image_url}  />
      <h3>{car.brand} {car.model}</h3>
      <p className="price">{car.price_day} € / jour</p>

      <button className="btn-reserve" onClick={handleReserve}>
        Réserver
      </button>
    </div>
  );
}