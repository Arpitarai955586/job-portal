const College=require('../models/college')

// add the college
exports.addCollege=async(req,res)=>{
    try{
         
     const college=await College.create({
        ...req.body,
        created_by : req.user.id
     })
     res.status(200).json({message:" add successful",college})
    }
    catch (err){
        res.status(500).json({error:err.message})
    }
}

// update the college data

exports.getCollegeById=async(req,res)=>{
    try{
        const college=await College.findById(req.params.id)
        if(!college) {
            return res.status(404).json({message:"unthorized"})
        }

        const updateCollege=await College.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true,runValidators:true}
        )
        res.status(200).json({message:"updated successful",updateCollege})
    }
    catch (err){
        res.status(403).json({error:err.message})
    }
}

// deleted the college the data

exports.deleteCollege=async(req,res)=>{
    try{
        const college=await College.findById(req.params.id)
        if(!college){
            return res.status(403).json({message:"college are not found"})
        }
        await College.findByIdAndDelete(req.params.id)
        res.status(200).json({message:"delete successful"})
    }
    catch(err){
        res.status(500).json({error:err.message})
    }
}