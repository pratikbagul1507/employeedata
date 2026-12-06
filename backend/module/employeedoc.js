import mongoose from 'mongoose'
const employeedocdata = mongoose.Schema({
    employeeid: {
        type: Number
    },
    employeename: {
        type: String
             
    },
    employeeemail: {
        type: String
        
    },
    employeephone: {
        type: Number
       
    },
    employeeaddress: {
        type: String
        
    }
})

const employeedoc = mongoose.model('employeedoc', employeedocdata);
export default employeedoc