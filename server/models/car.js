import sequelize from "../config/db.js";
import { DataTypes } from "sequelize";


const car=sequelize.define("car",{
   brand:{
    type:DataTypes.STRING,
    allowNull:false
   },
   model:{
    type:DataTypes.STRING,
    allowNull:false  }
,
price_day:{
    type:DataTypes.DECIMAL(10,2),
    allowNull:false,
},
is_available:{
    type:DataTypes.BOOLEAN,
    defaultValue:true,
    allowNull:true
},
image_url:{
    type:DataTypes.STRING,
    allowNull:false,
}
})

export default car