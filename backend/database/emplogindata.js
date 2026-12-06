import mongoose from 'mongoose';
const employeedata = mongoose.connect("mongodb://localhost:27017/employeedata")
.then(()=>console.log("Database connected"))
.catch((err)=>console.log(err))