const User=require('../models/user')
const bcrypt=require('bcryptjs')
const jwt=require('jsonwebtoken')

// register the user
exports.register=async(req,res)=>{
    const {name ,email,password}=req.body;
     const hashPassword=await bcrypt.hash(password,10)


    try{
        const user = new User({name,email,password:hashPassword})
       
        await user.save();
        res.status(201).json({message:"User register is successful",user})
    }
    catch (err){
        res.status(404).json({error:err.message})
    }
}

// login the user

exports.login = async(req,res)=>{
    const {email ,password} =req.body;
    try{
        const user= await User.findOne({email})
        if(!user ){
            return res.status(401).json({message:"Invalid credentials"})
        }
        const isMatch= await bcrypt.compare(password,user.password)
        if(!isMatch) return res.status(202).json({message:"wrpng password"})

        const token = jwt.sign( { id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' } )
        res.status(200).json({message: "login successful", token})
    }

    catch(err){
        res.status(500).json({error:err.message})
    }
}