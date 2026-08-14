import React from "react";
import { Link } from "react-router-dom";
import "../App.css";
import {useNavigate } from 'react-router-dom';

export default function Header({
  selectedBrand, setSelectedBrand,selectedModel,setSelectedModel,brands = [],models = []}) {

 const navigate = useNavigate();
   const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user')); 


  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };






  return (
    <header className="header">
      {/* Logo */}
      <div className="header-logo">
        <Link to="/">🚗 AutoRental</Link>
      </div>

 
      <div className="header-search">
       
        <select
          className="brand-select"
          value={selectedBrand}
          onChange={(e) => {
            setSelectedBrand(e.target.value);setSelectedModel("");  }}
        >
          <option value="">Toutes les marques</option>
          {brands.map((brand, index) => (
            <option key={index} value={brand}>
              {brand}
            </option>
          ))}
        </select>

       
        <select
          className="model-select"
          value={selectedModel}
          onChange={(e) => setSelectedModel(e.target.value)}
        >
          <option value="">Tous les modèles</option>
          {models.map((model, index) => (
            <option key={index} value={model}>
              {model}
            </option>
          ))}
        </select>
      </div>

      <nav className="header-nav">
        <Link to="/" className="nav-link">Accueil</Link>
         {token && user ? (
        <div className="user-menu">
          <span className="user-name">👤 {user.name  || "Mon Compte"}</span>
          <button onClick={handleLogout} className="btn-logout">
            Déconnexion
          </button>
        </div>
      ) : (
        <div className="auth-links">
          <Link to="/login">Connexion</Link>  
          <Link to="/register">Inscription</Link>
        </div>
      )}
      </nav>
    </header>
  );
}