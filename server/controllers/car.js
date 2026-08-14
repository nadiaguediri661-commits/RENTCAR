import {Car} from "../models/index.js"


export const getAllcars=async(req, res)=>{
try{
  
const cars=await Car.findAll()
return res.status(200).json(cars)
}
catch(error){console.log("error")
res.status(500).json({message:"error in fetching data"})
}}

export const getCarById = async (req, res) => {
  try {
    const { id } = req.params;
    const car = await Car.findByPk(id); 
    if (!car) {
      return res.status(404).json({ message: "Voiture non trouvée" });
    }
    res.json(car);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



export const addcar=async(req,res)=>{
try{
 const {brand,model,price_day,is_available,image_url}=req.body
 const newcar=await Car.create({brand,model,price_day,is_available,image_url})
 return res.status(201).json({message:"car created"})
}
catch(error){console.log(error)
res.status(500).json({message:"failed in creating new car"})
}}

export const deletecar = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Car.destroy({ where: { id } });
    if (!deleted) {
      return res.status(404).json({ message: "car not found" });
    }
    return res.status(200).json({ message: "car deleted successfully" });
  } catch (error) {
    console.log(error, "error from deleting car");
    return res.status(500).json({ message: "failed to delete car" });
  }
};

export const updatecar = async (req, res) => {
  try {
    const { id } = req.params;
    const { is_available, price_day } = req.body;

    const [updated] = await Car.update({ is_available, price_day },{ where: { id } });

    if (!updated) {
      return res.status(404).json({ message: "car not found" });
    }

    const updatedcar = await Car.findByPk(id);
    return res .status(200).json({ message: "car updated successfully", data: updatedcar });
  } catch (error) {
    console.log(error, "error from updating car");
    return res.status(500).json({ message: "failed to update car" });
  }
};