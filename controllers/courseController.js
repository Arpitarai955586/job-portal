const  Course=require('../models/course')

// add the course
exports.addCourse=async(req,res)=>{
  try{
      const course=await Course.create({
        ...req.body,
        created_by:req.user.id
    })
    res.status(200).json({message:"added successfull",course})
  }
  catch (err){
    res.status(500).json({error:err.message})
  }
    

}
// Update the course
exports.getCourseById=async(req,res)=>{
    try{
        const course=await Course.findById(req.params.id)
        if(!course){
            return res.status(403).json({message:"unauthorised"})
        }
        const updateCourse=await Course.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true,unValidators:true}
        )
        res.status(200).json({message:"update successful",updateCourse})
    }
    catch (err){
        res.status(404).json({error:err.message

        })
    }
}

// delete the course
exports.deleteCourse=async(req,res)=>{
    try{
        const course=await Course.findById(req.params.id)
        if(!course){
            return res.status(403).json({message:"course is not found"})
        }
        await Course.findByIdAndDelete(req.params.id)
        res.status(200).json({message:"delete Successful"})
    }
    catch(err){
        res.status(500).json({error:err.message})
    }
}