const Exam = require('../models/exam')

// add the exam
exports.addExam = async (req, res) => {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: "Unauthorized" })
    }

    const exam = await Exam.create({
      ...req.body,
      created_by: req.user.id
    })

    res.status(201).json({
      message: "Exam added successfully",
      exam
    })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

// update the exam
exports.getExamById=async(req,res)=>{
    try{
        const exam=await Exam.findById(req.params.id);
        if(!exam){
            return  res.status(404).json({message:"exam not found"})
        }
// only creator can update
    if(exam.created_by.toString() !== req.user.id){
        return res.status(403).json({message:"you are not allowed to update this"})
    }
    const updatedExam=await Exam.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true}
    )

        res.status(200).json({message:"update is successful",exam:updatedExam})
    }
    catch(err){
        res.status(404).json({error:err.message})
    }
}

// delete the exam

exports.deleteExam=async(req,res)=>{
try{
    const exam=await Exam.findById(req.params.id)
    if(!exam){
        return res.status(404).json({message:"Exam not found"})
    }
    // only creator is delete
    if(exam.created_by.toString()!==req.user.id){
        return res.status(403).json({message:"you are not allow to delete this"})
    }
    await Exam.findByIdAndDelete(req.params.id)
    res.status(200).json({message :"deleted successfully"})
}
catch(err){
    res.status(500).json({error:err.message})
}
}
