const mongoose=require('mongoose');

const userschema=new mongoose.Schema({
    username:{
        type:String,
        required:true,
    },
    password:{
        type:String,
        required:true,
    },
    location:{
        type:String,
    },
    role:{
        type: String,
        enum:["user","admin","guest"],
        default:"guest",
    },
});

module.exports=mongoose.model("User",userschema);


//collection name : user

