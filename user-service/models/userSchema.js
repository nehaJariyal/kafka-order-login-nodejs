const mongoose=require('./mongoose.js');
const userSchema = new mongoose.Schema({
    userid: {
        type: String,
        require: true,
        
     },
     username: {
        type: String,
        require: true,
        
     },
    password: {
       type: String,
       require: true,

    },
   
   },{timestamps:true});
   
   module.exports=mongoose.model("User", userSchema);

  