import { Rental, Car, User } from "../models/index.js";


export const createRental = async (req, res) => {
  try {
    const { car_Id, startDate, endDate, totalPrice } = req.body;
    const  user_Id=req.user.id
    const car = await Car.findByPk(carId);
    if (!car) {
      return res.status(404).json({ message: "Voiture non trouvée." });
    }

    
    if (!car.is_available) {
      return res.status(400).json({ message: "Cette voiture n'est pas disponible." });
    }

   
    const newRental = await Rental.create({
      user_Id,
      car_Id,
      startDate,
      endDate,
      totalPrice,
      status: "confirmed"
    });

    
    await car.update({ is_available: false });

    return res.status(201).json({
      message: "Réservation effectuée avec succès !",
      rental: newRental
    });
  } catch (error) {
    console.error("Erreur création réservation :", error);
    return res.status(500).json({ message: "Erreur serveur lors de la réservation." });
  }
};


export const getUserRentals = async (req, res) => {
  try {
    const { userId } = req.params;

    const rentals = await Rental.findAll({
      where: { userId },
      include: [
        { model: Car, attributes: ["id", "brand", "model", "image_url", "price_day"] }
      ]
    });

    return res.status(200).json(rentals);
  } catch (error) {
    console.error("Erreur récupération réservations :", error);
    return res.status(500).json({ message: "Erreur serveur." });
  }
};


export const getAllRentals = async (req, res) => {
  try {
    const rentals = await Rental.findAll({
      include: [
        { model: User, attributes: ["id", "name", "email"] },
        { model: Car, attributes: ["id", "brand", "model"] }
      ]
    });

    return res.status(200).json(rentals);
  } catch (error) {
    console.error("Erreur récupération globale des réservations :", error);
    return res.status(500).json({ message: "Erreur serveur." });
  }
};

// 4. Annuler une réservation
export const cancelRental = async (req, res) => {
  try {
    const { id } = req.params;

    const rental = await Rental.findByPk(id);
    if (!rental) {
      return res.status(404).json({ message: "Réservation non trouvée." });
    }

    // Mettre à jour le statut de la réservation
    await rental.update({ status: "cancelled" });

    // Libérer la voiture associée
    const car = await Car.findByPk(rental.carId);
    if (car) {
      await car.update({ is_available: true });
    }

    return res.status(200).json({ message: "Réservation annulée avec succès." });
  } catch (error) {
    console.error("Erreur annulation réservation :", error);
    return res.status(500).json({ message: "Erreur serveur." });
  }
};