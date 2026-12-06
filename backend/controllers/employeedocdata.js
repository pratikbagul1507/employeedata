import employeedoc from '../module/employeedoc.js'

export const putempdoc = async(req,res)=>{
    const employeedocdata = await employeedoc.insertMany(req.body)
    .then((data)=> console.log(data))
    res.send("put request is working")
    .catch((err)=>console.error(err))
    console.log(err)
       
     
}