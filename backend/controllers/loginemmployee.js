import employeelogin from "../module/employeeschema.js"
export const putemp = async(req,res)=>{
    const empdata = await employeelogin.insertMany(req.body)
        res.send('put request is working');
}


export const matchemp = async(req,res)=>{
      
    const matchdata = await employeelogin.findOne({email:req.body.email,password:req.body.password});
   if(matchdata){
    // Create session for logged-in user
    req.session.userId = matchdata._id;
    req.session.email = matchdata.email;
    req.session.loggedIn = true;
    
    res.send({message:'Login Successful',color:'green', userId: matchdata._id});
   }else{
    res.send({message:'Invalid Email or Password',color:'red'});
}
}

export const checkAuth = async(req,res)=>{
    if(req.session.loggedIn){
        res.send({loggedIn: true, userId: req.session.userId, email: req.session.email});
    }else{
        res.send({loggedIn: false});
    }
}

export const logout = async(req,res)=>{
    req.session.destroy((err)=>{
        if(err){
            res.send({message:'Logout failed',color:'red'});
        }else{
            res.send({message:'Logged out successfully',color:'green'});
        }
    });
}   


