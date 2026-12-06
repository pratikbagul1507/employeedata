import mongoose from "mongoose";

const employeeloginschema = mongoose.Schema({
    email:{
        type:String,},
    password:{
        type:String,},
    
})

const employeelogin = mongoose.model('employeelogin',employeeloginschema);
export default  employeelogin