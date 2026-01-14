const mongoose=require('mongoose')

const courseSchema= new mongoose.Schema({
        name:{type:String},
     duration:{type:String},
     slug:{type:String},
        eligibility:{type:String},
        career_scope:{type:String},
        is_Active : {type:Boolean
            ,default:true
        },
         created_by:{type:mongoose.Schema.Types.ObjectId, ref:"user",required:true}
    

},{timestamps:true})

module.exports = mongoose.model('Course',courseSchema)