import sequelize from "../config/db.js";
import User from "./user.js"
import Car from "./car.js"
import Rental from "./rental.js"

User.belongsToMany(Car,{through:Rental,foreignKey:"userId"})
Car.belongsToMany(User,{through:Rental,foreignKey:"carId"})

User.hasMany(Rental,{foreignKey:"userId",onDelete:"CASCADE"})
Rental.belongsTo(User,{foreignKey:"userId"})


Car.hasMany(Rental,{foreignKey:"carId",onDelete:"CASCADE"})
Rental.belongsTo(Car,{foreignKey:"carId"})

export {sequelize,User,Car,Rental}
