const mongoose=require('mongoose');
const userSchema=new mongoose.Schema({
    username:{
        type:String, required:true, unique:true, trime:true},
        email:{
            type:String, required:true, unique:true, lowercase:true},
        password:{
            type:String, required:true, select:false},
    },
   {timestamps:true}
);
module.export=mongoose.model('User', userSchema);