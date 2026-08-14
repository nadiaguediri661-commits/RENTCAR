import sequelize from "../config/db.js";
import { DataTypes } from "sequelize";


const rental=sequelize.define("rental",{
startDate:{
    type:DataTypes.DATEONLY,
    allowNull:false
   },
   endDate:{
    type:DataTypes.DATEONLY,
    allowNull:false  }
,
totalPrice:{
    type:DataTypes.DECIMAL(10,2),
    allowNull:false,
},
status:{
    type:DataTypes.STRING,
    defaultValue:"confirmed",
    allowNull:true
}
})

export default rental