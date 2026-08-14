import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import API from './api/axios'; 

import Header from './components/Header';
import Home from './components/Home';
import Footer from './components/Footer';
import Login from './components/Login';
import Register from './components/Register';
import CarDetails from './components/CardDetails';

function App() {
  const [cars, setCars] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState('');
  const [selectedModel, setSelectedModel] = useState('');

  // Récupération des voitures
  const fetchCars = async () => {
    try {
      const response = await API.get('/cars');
      setCars(response.data);
    } catch (error) {
      console.log("Erreur lors de la récupération des voitures :", error);
    }
  };

  useEffect(() => {fetchCars();}, []);

  
  const brands = [...new Set(cars.map((car) => car.brand))];


  const models = [...new Set(cars.filter((car) => selectedBrand === '' || car.brand === selectedBrand)
      .map((car) => car.model)
  )];

 
  const filteredCars = cars.filter((car) => {
    const matchesBrand = selectedBrand === '' || car.brand === selectedBrand;
    const matchesModel = selectedModel === '' || car.model === selectedModel;
    return matchesBrand && matchesModel;
  });

  return (
    <div>
      <Header
        selectedBrand={selectedBrand}
        setSelectedBrand={setSelectedBrand}
        selectedModel={selectedModel}
        setSelectedModel={setSelectedModel}
        brands={brands}
        models={models}
      />

      <Routes>
        <Route path="/" element={<Home cars={filteredCars} />} />
        <Route path="/cars/:id" element={<CarDetails/>}/>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;