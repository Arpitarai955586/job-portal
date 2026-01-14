const mongoose=require('mongoose')

const blogSchema=new mongoose.Schema({
   title:{type:String},
   body:{type:String},
   type:{type:String,enum:['blog','guide','article'],require:true},
  created_by: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
          required: true
        },
   is_published:{type:Boolean,default:true},
   
},{timestamps:true}
)

module.exports=mongoose.model('Blog',blogSchema)