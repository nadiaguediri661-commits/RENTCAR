import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api/axios';
import '../App.css';

export default function CarDetails() {
  const { id } = useParams(); 
  const [car, setCar] = useState(null);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const navigate = useNavigate();


  const calculateTotalPrice = () => {
  if (!startDate || !endDate || !car) return 0;
  
  const start = new Date(startDate);
  const end = new Date(endDate);
  
 
  const diffTime = end - start;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  return diffDays > 0 ? diffDays * car.price_day : 0;
};
  useEffect(() => {
    API.get(`/cars/${id}`)
      .then((res) => setCar(res.data))
      .catch((err) => console.error("Erreur lors de la récupération de la voiture :", err));
  }, [id]);

  const handleSubmitReservation = (e) => {
    e.preventDefault();
    const token=localStorage.getItem('token')
    if(!token)
    {alert("vous devez etre connecté pour reserver")}
    
    API.post('/rentals', { car_id: id, startDate: startDate, endDate: endDate,totalPrice:calculateTotalPrice() },{headers:{Authorization:`Bearer ${token}`}})
      .then(() => {
        alert('Réservation effectuée avec succès !');
        navigate('/');
      })
      .catch((err) => alert('Erreur ou voiture indisponible pour ces dates.'));
  };

  if (!car) return <p>Chargement des détails...</p>;

  return (
    <div className="car-details-container">
      <h2>{car.brand} {car.model}</h2>
      <img src={car.image_url} alt={car.model} style={{ maxWidth: '400px' }} />
      <p>Prix : {car.price_day} € / jour</p>

      <form onSubmit={handleSubmitReservation} className="reservation-form">
        <h3>Choisir vos dates de réservation</h3>
        <label>
          Date de début :
          <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} required />
        </label>
        <label>
          Date de fin :
          <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} required />
        </label>
        {startDate && endDate && <p className='total-price'>Prix total:{calculateTotalPrice()}</p>}
        <button type="submit">Confirmer la réservation</button>
      </form>
    </div>
  );
}