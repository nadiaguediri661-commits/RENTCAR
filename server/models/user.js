import sequelize from "../config/db.js";
import { DataTypes } from "sequelize";


const user=sequelize.define("user",{
   name:{
    type:DataTypes.STRING,
    allowNull:false
   },
   email:{
    type:DataTypes.STRING,
    unique:true,
    allowNull:false  }
,
password:{
    type:DataTypes.STRING,
    allowNull:false,
},
age:{
    type:DataTypes.INTEGER,   
    allowNull:true
},
role:{
    type:DataTypes.STRING,
    defaultValue:"client",
    allowNull:false,
}
})

export default user