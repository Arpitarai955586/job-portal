const mongoose=require('mongoose')
const collegeSchema=new mongoose.Schema({
    name:{type:"string"},
    city:{type:"string"},
    state:{type:"string"},
    fees:{type:"string"},
    admission_process:{type:"string"},
    created_by: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
      }

},{timestamps:true})
module.exports= mongoose.model('College',collegeSchema)