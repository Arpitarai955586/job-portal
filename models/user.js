const mongoose =require('mongoose')

// create the schema
const userSchema  = new mongoose.Schema({
    name:{type:String},
    email:{type:String,required:true,unique:true},
    password:{type:String}

})
// create the model
module.exports=mongoose.model('User',userSchema);